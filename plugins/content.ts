import fs from "node:fs"
import path from "node:path"
import { Marked, type Tokens } from "marked"
import markedFootnote from "marked-footnote"
import YAML from "yaml"
import type { Plugin } from "vite"
import { t } from "../src/i18n"
import { isEn } from "../src/lang"
import { slugify } from "../src/lib/slugify"
import { site } from "../src/site.config"
import type { Article, Content, TocItem } from "../src/content/types"

/**
 * Reads every Markdown file in content/articles at build time and exposes the
 * result as `virtual:content`. This is the "database": plain files in the repo.
 * It also runs friendly SEO checks on each article.
 */

const VIRTUAL_ID = "virtual:content"
const RESOLVED_ID = "\0" + VIRTUAL_ID
const GREEK_DIR = "content/articles"
const ENGLISH_DIR = "content/articles-en"
export const CONTENT_DIR = isEn ? ENGLISH_DIR : GREEK_DIR
const OTHER_DIR = isEn ? GREEK_DIR : ENGLISH_DIR

const WORDS_PER_MINUTE = 200

function escapeAttr(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
}

function stripHtml(html: string) {
  return html
    .replace(/<sup[\s\S]*?<\/sup>/g, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim()
}

function truncate(text: string, max: number) {
  if (text.length <= max) return text
  const cut = text.slice(0, max)
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:·.—–-]+$/, "") + "…"
}

function resolveAsset(src: string, base: string) {
  if (!src || /^([a-z]+:)?\/\//i.test(src) || src.startsWith("data:"))
    return src
  return base + src.replace(/^\.?\//, "")
}

function asString(value: unknown): string {
  if (typeof value === "string") return value.trim()
  if (typeof value === "number") return String(value)
  return ""
}

function asDate(value: unknown): string | undefined {
  if (value instanceof Date && !Number.isNaN(value.getTime()))
    return value.toISOString().slice(0, 10)
  const text = asString(value)
  if (/^\d{4}-\d{2}-\d{2}/.test(text)) return text.slice(0, 10)
  if (text) {
    const parsed = new Date(text)
    if (!Number.isNaN(parsed.getTime()))
      return parsed.toISOString().slice(0, 10)
  }
  return undefined
}

function asList(value: unknown): string[] {
  if (Array.isArray(value)) return value.map(asString).filter(Boolean)
  return asString(value)
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean)
}

const dateFormatter = new Intl.DateTimeFormat(isEn ? "en-GB" : "el-GR", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
})

function parseFrontmatter(raw: string) {
  const match = raw
    .replace(/^\uFEFF/, "")
    .match(/^---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)([\s\S]*)$/)
  if (!match) return { data: {} as Record<string, unknown>, body: raw }
  const data = (YAML.parse(match[1]) ?? {}) as Record<string, unknown>
  return { data, body: match[2] }
}

function renderMarkdown(markdown: string, base: string) {
  const toc: TocItem[] = []
  const usedIds = new Map<string, number>()
  let imagesWithoutAlt = 0

  const uniqueId = (text: string) => {
    const id = slugify(text) || "enotita"
    const count = usedIds.get(id) ?? 0
    usedIds.set(id, count + 1)
    return count ? `${id}-${count + 1}` : id
  }

  const marked = new Marked({ gfm: true })
  marked.use(
    markedFootnote({
      description: t.notes,
      headingClass: "footnotes-title",
      backRefLabel: t.backToRef,
    }),
  )
  marked.use({
    renderer: {
      heading(token: Tokens.Heading) {
        // Only one h1 per page (the title), so headings inside articles start at h2.
        const depth = Math.min(Math.max(token.depth, 2), 6)
        const inner = this.parser.parseInline(token.tokens)
        const text = stripHtml(inner)
        const id = uniqueId(text)
        if (depth === 2) toc.push({ id, text })
        return `<h${depth} id="${id}">${inner}</h${depth}>\n`
      },
      image(token: Tokens.Image) {
        if (!token.text.trim()) imagesWithoutAlt++
        const title = token.title ? ` title="${escapeAttr(token.title)}"` : ""
        return `<img src="${escapeAttr(resolveAsset(token.href, base))}" alt="${escapeAttr(token.text)}"${title} loading="lazy" decoding="async">`
      },
      link(token: Tokens.Link) {
        const inner = this.parser.parseInline(token.tokens)
        const external = /^https?:\/\//i.test(token.href)
        const hrefValue = external ? token.href : resolveAsset(token.href, base)
        const title = token.title ? ` title="${escapeAttr(token.title)}"` : ""
        const rel = external ? ' rel="noopener" target="_blank"' : ""
        return `<a href="${escapeAttr(hrefValue)}"${title}${rel}>${inner}</a>`
      },
    },
  })

  const html = marked.parse(markdown, { async: false }) as string
  return { html, toc, imagesWithoutAlt }
}

type Frontmatter = { slug: string; category: string; translationOf: string }

/** Slugs and topics of the published articles in the other language. */
function readOther(root: string): Frontmatter[] {
  const dir = path.resolve(root, OTHER_DIR)
  if (!fs.existsSync(dir)) return []
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".md") && !file.startsWith("_"))
    .map((file) => parseFrontmatter(fs.readFileSync(path.join(dir, file), "utf8")).data)
    .filter((data) => data.draft !== true && data.draft !== "true")
    .map((data) => ({
      slug: slugify(asString(data.slug) || asString(data.title)),
      category: asString(data.category),
      translationOf: slugify(asString(data.translation_of)),
    }))
}

export function loadContent(root: string, base: string): Content {
  const dir = path.resolve(root, CONTENT_DIR)
  const warnings: string[] = []
  const articles: Article[] = []
  const files = fs.existsSync(dir)
    ? fs
        .readdirSync(dir)
        .filter((file) => file.endsWith(".md") && !file.startsWith("_"))
        .sort()
    : []

  const others = readOther(root)
  const seenSlugs = new Set<string>()
  const seenTitles = new Map<string, string>()

  for (const file of files) {
    const { data, body } = parseFrontmatter(
      fs.readFileSync(path.join(dir, file), "utf8"),
    )
    if (data.draft === true || data.draft === "true") continue

    const warn = (message: string) => warnings.push(`${file}: ${message}`)

    let title = asString(data.title)
    if (!title) {
      warn("δεν έχει τίτλο (title). Χρησιμοποιήθηκε το όνομα του αρχείου.")
      title = file.replace(/\.md$/, "")
    }

    let slug = slugify(asString(data.slug) || title)
    if (seenSlugs.has(slug)) {
      warn(`η διεύθυνση «${slug}» υπάρχει ήδη. Πρόσθεσε ένα δικό σου slug.`)
      let n = 2
      while (seenSlugs.has(`${slug}-${n}`)) n++
      slug = `${slug}-${n}`
    }
    seenSlugs.add(slug)

    const titleKey = title.toLowerCase()
    if (seenTitles.has(titleKey))
      warn(
        `έχει τον ίδιο τίτλο με το ${seenTitles.get(titleKey)}. Κάθε άρθρο θέλει μοναδικό τίτλο.`,
      )
    seenTitles.set(titleKey, file)

    // English articles name the Greek article they translate (translation_of).
    const translationOf = slugify(asString(data.translation_of))
    const otherSlug = isEn
      ? others.find((other) => other.slug === translationOf)?.slug
      : others.find((other) => other.translationOf === slug)?.slug
    if (isEn && !otherSlug)
      warn("δεν συνδέεται με δημοσιευμένο ελληνικό άρθρο (translation_of).")

    let date = asDate(data.date)
    if (!date) {
      warn("δεν έχει ημερομηνία (date). Μπήκε η σημερινή.")
      date = new Date().toISOString().slice(0, 10)
    }
    const updated = asDate(data.updated)

    let category = asString(data.category)
    if (!category) {
      warn(`δεν έχει θεματική (category). Μπήκε «${site.categories[0]}».`)
      category = site.categories[0]
    } else if (!(site.categories as readonly string[]).includes(category)) {
      warn(`η θεματική «${category}» δεν υπάρχει στο src/site.config.ts.`)
    }

    const { html, toc, imagesWithoutAlt } = renderMarkdown(body, base)
    const text = stripHtml(html)
    const wordCount = text ? text.split(" ").length : 0
    const firstParagraph = stripHtml(
      html.match(/<p>([\s\S]*?)<\/p>/)?.[1] ?? text,
    )

    let description = asString(data.description)
    if (!description) {
      warn(
        "δεν έχει περιγραφή (description). Φτιάχτηκε αυτόματα από την πρώτη παράγραφο, αλλά μια δική σου περιγραφή 120–160 χαρακτήρων αποδίδει καλύτερα στο Google.",
      )
      description = truncate(firstParagraph, 155)
    } else if (description.length < 70 || description.length > 160) {
      warn(
        `η περιγραφή έχει ${description.length} χαρακτήρες. Το Google δείχνει καλύτερα 120–160.`,
      )
    }

    if (title.length > 60)
      warn(
        `ο τίτλος έχει ${title.length} χαρακτήρες. Το Google δείχνει περίπου 60, οπότε θα κοπεί. Σκέψου έναν πιο σύντομο.`,
      )

    const tags = asList(data.tags)
    if (!tags.length)
      warn(
        "δεν έχει λέξεις-κλειδιά (tags). Βοηθούν να συνδεθεί με σχετικά άρθρα.",
      )

    const cover = asString(data.cover)
    const coverAlt = asString(data.cover_alt)
    if (cover && !coverAlt)
      warn(
        "η εικόνα εξωφύλλου δεν έχει περιγραφή (cover_alt). Το Google «διαβάζει» τις εικόνες μόνο από αυτήν.",
      )
    if (imagesWithoutAlt)
      warn(
        `${imagesWithoutAlt} εικόνα/ες μέσα στο κείμενο δεν έχουν περιγραφή (alt).`,
      )
    if (wordCount < 300)
      warn(
        `έχει μόνο ${wordCount} λέξεις. Τα άρθρα με 300+ λέξεις κατατάσσονται συνήθως καλύτερα.`,
      )

    const titleItalic = asString(data.title_italic)

    articles.push({
      slug,
      title,
      titleItalic:
        titleItalic && title.endsWith(titleItalic) ? titleItalic : undefined,
      subtitle: asString(data.subtitle) || undefined,
      description,
      date,
      dateLabel: dateFormatter.format(new Date(`${date}T00:00:00Z`)),
      updated,
      author: asString(data.author) || undefined,
      category,
      categorySlug: slugify(category),
      tags: tags.map((name) => ({ name, slug: slugify(name) })),
      cover: cover ? resolveAsset(cover, base) : undefined,
      coverAlt,
      coverCaption: asString(data.cover_caption) || undefined,
      readingTime: Math.max(1, Math.round(wordCount / WORDS_PER_MINUTE)),
      featured: data.featured === true,
      otherSlug,
      html,
      excerpt: truncate(firstParagraph, 320),
      toc: toc.length >= 3 ? toc : [],
      wordCount,
    })
  }

  articles.sort(
    (a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title),
  )
  return { articles, warnings, otherCategories: [...new Set(others.map((o) => o.category))] }
}

export function contentPlugin(): Plugin {
  let base = "/"
  let root = process.cwd()

  return {
    name: "blog-content",
    configResolved(config) {
      base = config.base
      root = config.root
    },
    resolveId(id) {
      if (id === VIRTUAL_ID) return RESOLVED_ID
      return null
    },
    load(id) {
      if (id !== RESOLVED_ID) return null
      // Changes in dev are picked up by the watcher in configureServer below.
      return `export default ${JSON.stringify(loadContent(root, base))}`
    },
    configureServer(server) {
      const dir = path.resolve(root, CONTENT_DIR)
      const printWarnings = () => {
        const { warnings } = loadContent(root, base)
        for (const warning of warnings)
          server.config.logger.warn(`SEO · ${warning}`)
      }
      printWarnings()
      server.watcher.add(dir)
      const onChange = (file: string) => {
        if (!path.resolve(file).startsWith(dir)) return
        const mod = server.moduleGraph.getModuleById(RESOLVED_ID)
        if (mod) server.moduleGraph.invalidateModule(mod)
        printWarnings()
        server.ws.send({ type: "full-reload", path: "*" })
      }
      server.watcher.on("add", onChange)
      server.watcher.on("change", onChange)
      server.watcher.on("unlink", onChange)
    },
  }
}
