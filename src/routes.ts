import type {
  Article,
  ArticleSummary,
  CategoryInfo,
  Content,
} from "./content/types"
import { t } from "./i18n"
import { slugify } from "./lib/slugify"
import {
  absoluteAssetUrl,
  aboutPath,
  absoluteUrl,
  articlePath,
  articlesPath,
  categoryPath,
  otherSegments,
  segments,
  tagPath,
} from "./lib/url"
import { otherSite, site } from "./site.config"
import type { HeadData } from "./seo"

export type Crumb = { name: string; path: string }

type Shared = {
  categories: CategoryInfo[]
  /** The same page in the other language (falls back to its home page). */
  otherPath?: string
}

type HomeData = {
  type: "home"
  featured?: ArticleSummary & { excerpt: string }
  recent: ArticleSummary[]
}
type ArticleData = {
  type: "article"
  article: Article
  related: ArticleSummary[]
  url: string
  crumbs: Crumb[]
}
type ListingData = {
  type: "listing"
  kicker: string
  title: string
  intro?: string
  articles: ArticleSummary[]
  searchable: boolean
  crumbs: Crumb[]
  activeCategory?: string
}

export type PageData = Shared & (HomeData | ArticleData | ListingData | { type: "about" } | { type: "notfound" })

export type ResolvedPage = { data: PageData; head: HeadData }

export function summarize(article: Article): ArticleSummary {
  const {
    html: _html,
    excerpt: _excerpt,
    toc: _toc,
    wordCount: _wordCount,
    ...summary
  } = article
  return summary
}

export function getCategories(content: Content): CategoryInfo[] {
  const names = [...site.categories] as string[]
  for (const article of content.articles)
    if (!names.includes(article.category)) names.push(article.category)
  return names
    .map((name) => ({
      name,
      slug: slugify(name),
      count: content.articles.filter((a) => a.category === name).length,
    }))
    .filter((category) => category.count > 0)
}

export function getTags(content: Content) {
  const tags = new Map<string, string>()
  for (const article of content.articles)
    for (const tag of article.tags)
      if (!tags.has(tag.slug)) tags.set(tag.slug, tag.name)
  return [...tags].map(([slug, name]) => ({ slug, name }))
}

/** Every URL that gets its own HTML file at build time. */
export function listPaths(content: Content): string[] {
  return [
    "/",
    articlesPath,
    aboutPath,
    ...content.articles.map((a) => articlePath(a.slug)),
    ...getCategories(content).map((c) => categoryPath(c.slug)),
    ...getTags(content).map((t) => tagPath(t.slug)),
  ]
}

function related(article: Article, content: Content): ArticleSummary[] {
  const tagSlugs = new Set(article.tags.map((t) => t.slug))
  return content.articles
    .filter((other) => other.slug !== article.slug)
    .map((other) => ({
      other,
      score:
        (other.category === article.category ? 2 : 0) +
        other.tags.filter((t) => tagSlugs.has(t.slug)).length,
    }))
    .sort(
      (a, b) => b.score - a.score || b.other.date.localeCompare(a.other.date),
    )
    .slice(0, 3)
    .map(({ other }) => summarize(other))
}

function breadcrumbJsonLd(crumbs: Crumb[], siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path, siteUrl),
    })),
  }
}

function publisherJsonLd(siteUrl: string) {
  return {
    "@type": "Organization",
    name: site.name,
    url: siteUrl,
    logo: { "@type": "ImageObject", url: absoluteUrl("/favicon.png", siteUrl) },
  }
}

function authorJsonLd(siteUrl: string) {
  return site.author.name
    ? {
        "@type": "Person",
        name: site.author.name,
        url: absoluteUrl(aboutPath, siteUrl),
      }
    : publisherJsonLd(siteUrl)
}

const home: Crumb = { name: t.home, path: "/" }

function resolvePageInLanguage(
  rawPath: string,
  content: Content,
  siteUrl: string,
): ResolvedPage {
  const path = (
    "/" + rawPath.replace(/^\/+/, "").replace(/index\.html$/, "")
  ).replace(/([^/])$/, "$1/")
  const categories = getCategories(content)
  const latestCover = content.articles.find((a) => a.cover)

  if (path === "/") {
    const featured =
      content.articles.find((a) => a.featured) ?? content.articles[0]
    return {
      data: {
        type: "home",
        categories,
        featured: featured
          ? { ...summarize(featured), excerpt: featured.excerpt }
          : undefined,
        recent: content.articles
          .filter((a) => a !== featured)
          .slice(0, 3)
          .map(summarize),
      },
      head: {
        title: `${site.name} · ${site.tagline.replace(/ · /g, ", ")}`,
        description: site.description,
        path,
        image: latestCover?.cover,
        imageAlt: latestCover?.coverAlt,
        type: "website",
        jsonLd: [
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: site.name,
            url: siteUrl,
            description: site.description,
            inLanguage: site.language,
            publisher: publisherJsonLd(siteUrl),
          },
        ],
      },
    }
  }

  const articleMatch = path.match(new RegExp(`^/${segments.articles}/([^/]+)/$`))
  const article =
    articleMatch && content.articles.find((a) => a.slug === articleMatch[1])
  if (article) {
    const url = absoluteUrl(articlePath(article.slug), siteUrl)
    const crumbs: Crumb[] = [
      home,
      { name: article.category, path: categoryPath(article.categorySlug) },
      { name: article.title, path: articlePath(article.slug) },
    ]
    return {
      data: {
        type: "article",
        categories,
        article,
        related: related(article, content),
        url,
        crumbs,
      },
      head: {
        title: `${article.title} · ${site.name}`,
        description: article.description,
        path,
        image: article.cover,
        imageAlt: article.coverAlt,
        type: "article",
        publishedTime: article.date,
        modifiedTime: article.updated ?? article.date,
        section: article.category,
        tags: article.tags.map((t) => t.name),
        jsonLd: [
          {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: article.title,
            description: article.description,
            image: article.cover
              ? [absoluteAssetUrl(article.cover, siteUrl)]
              : undefined,
            datePublished: article.date,
            dateModified: article.updated ?? article.date,
            inLanguage: site.language,
            articleSection: article.category,
            keywords: article.tags.map((t) => t.name).join(", "),
            wordCount: article.wordCount,
            mainEntityOfPage: { "@type": "WebPage", "@id": url },
            author: article.author
              ? { "@type": "Person", name: article.author }
              : authorJsonLd(siteUrl),
            publisher: publisherJsonLd(siteUrl),
          },
          breadcrumbJsonLd(crumbs, siteUrl),
        ],
      },
    }
  }

  if (path === articlesPath) {
    const crumbs = [home, { name: t.articles, path }]
    return {
      data: {
        type: "listing",
        categories,
        kicker: t.archive,
        title: t.allArticles,
        intro: t.archiveIntro,
        articles: content.articles.map(summarize),
        searchable: true,
        crumbs,
      },
      head: {
        title: `${t.allArticles} · ${site.name}`,
        description: t.archiveDescription(
          site.name,
          site.tagline.replace(/ · /g, ", ").toLowerCase(),
        ),
        path,
        image: latestCover?.cover,
        type: "website",
        jsonLd: [breadcrumbJsonLd(crumbs, siteUrl)],
      },
    }
  }

  const categoryMatch = path.match(new RegExp(`^/${segments.category}/([^/]+)/$`))
  const category =
    categoryMatch && categories.find((c) => c.slug === categoryMatch[1])
  if (category) {
    const articles = content.articles.filter(
      (a) => a.categorySlug === category.slug,
    )
    const crumbs = [home, { name: category.name, path }]
    return {
      data: {
        type: "listing",
        categories,
        kicker: t.theme,
        title: category.name,
        articles: articles.map(summarize),
        searchable: false,
        crumbs,
        activeCategory: category.slug,
      },
      head: {
        title: `${category.name} · ${t.articles} · ${site.name}`,
        description: t.themeDescription(category.name, articles
          .slice(0, 3)
          .map((a) => a.title)
          .join(", ")).slice(0, 160),
        path,
        image: articles.find((a) => a.cover)?.cover,
        type: "website",
        jsonLd: [breadcrumbJsonLd(crumbs, siteUrl)],
      },
    }
  }

  const tagMatch = path.match(new RegExp(`^/${segments.tag}/([^/]+)/$`))
  const tag = tagMatch && getTags(content).find((t) => t.slug === tagMatch[1])
  if (tag) {
    const articles = content.articles.filter((a) =>
      a.tags.some((t) => t.slug === tag.slug),
    )
    const crumbs = [
      home,
      { name: t.articles, path: articlesPath },
      { name: tag.name, path },
    ]
    return {
      data: {
        type: "listing",
        categories,
        kicker: t.keyword,
        title: tag.name,
        articles: articles.map(summarize),
        searchable: false,
        crumbs,
      },
      head: {
        title: `${tag.name} · ${site.name}`,
        description: t.tagDescription(tag.name, articles
          .slice(0, 3)
          .map((a) => a.title)
          .join(", ")).slice(0, 160),
        path,
        image: articles.find((a) => a.cover)?.cover,
        type: "website",
        jsonLd: [breadcrumbJsonLd(crumbs, siteUrl)],
      },
    }
  }

  if (path === aboutPath) {
    const crumbs = [home, { name: t.about, path }]
    return {
      data: { type: "about", categories },
      head: {
        title: `${t.about} · ${site.name}`,
        description: `${site.about} ${site.author.bio}`.slice(0, 160),
        path,
        type: "website",
        jsonLd: [breadcrumbJsonLd(crumbs, siteUrl)],
      },
    }
  }

  return {
    data: { type: "notfound", categories },
    head: {
      title: `${t.notFoundHead} · ${site.name}`,
      description: site.description,
      path,
      type: "website",
      jsonLd: [],
      noindex: true,
    },
  }
}

/** The path of the same page in the other language, or undefined if there is none. */
function findOtherPath(data: PageData, head: HeadData, content: Content): string | undefined {
  if (data.type === "home") return "/"
  if (data.type === "about") return `/${otherSegments.about}/`
  if (data.type === "article")
    return data.article.otherSlug
      ? `/${otherSegments.articles}/${data.article.otherSlug}/`
      : undefined
  if (data.type !== "listing") return undefined
  if (head.path === articlesPath) return `/${otherSegments.articles}/`
  if (data.activeCategory) {
    const index = site.categories.findIndex((name) => slugify(name) === data.activeCategory)
    const other = otherSite.categories[index]
    // Only link to a topic page that really exists in the other language.
    if (other && content.otherCategories.includes(other))
      return `/${otherSegments.category}/${slugify(other)}/`
  }
  return undefined
}

export function resolvePage(rawPath: string, content: Content, siteUrl: string): ResolvedPage {
  const { data, head } = resolvePageInLanguage(rawPath, content, siteUrl)
  const otherPath = findOtherPath(data, head, content)
  return { data: { ...data, otherPath }, head: { ...head, otherPath } }
}
