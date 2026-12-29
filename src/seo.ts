import { lang } from "./lang"
import { BASE, absoluteAssetUrl, absoluteUrl, otherSiteUrl } from "./lib/url"
import { otherSite, site } from "./site.config"

export type HeadData = {
  title: string
  description: string
  /** Base-relative path, e.g. "/arthra/to-kleos/" */
  path: string
  image?: string
  imageAlt?: string
  type: "website" | "article"
  publishedTime?: string
  modifiedTime?: string
  section?: string
  tags?: string[]
  jsonLd: object[]
  noindex?: boolean
  /** The same page in the other language. */
  otherPath?: string
}

function esc(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
}

const meta = (attr: "name" | "property", key: string, content?: string) =>
  content ? `<meta ${attr}="${key}" content="${esc(content)}">` : ""

/** All per-page SEO tags as an HTML string for the <head>. */
export function renderHead(
  head: HeadData,
  siteUrl: string,
  indexing: boolean,
): string {
  const canonical = absoluteUrl(head.path, siteUrl)
  const image = head.image ? absoluteAssetUrl(head.image, siteUrl) : undefined
  const robots =
    indexing && !head.noindex
      ? "index, follow, max-image-preview:large"
      : "noindex, nofollow"

  // Tells Google which page to show to Greek readers and which to everyone else.
  const other =
    head.otherPath && !head.noindex
      ? absoluteUrl(head.otherPath, otherSiteUrl(siteUrl))
      : undefined
  const alternate = (code: string, url: string) =>
    `<link rel="alternate" hreflang="${code}" href="${esc(url)}">`
  const alternates = other
    ? [
        alternate(lang, canonical),
        alternate(otherSite.language, other),
        alternate("x-default", lang === "en" ? canonical : other),
      ]
    : []

  return [
    `<title>${esc(head.title)}</title>`,
    meta("name", "description", head.description),
    meta("name", "robots", robots),
    head.noindex ? "" : `<link rel="canonical" href="${esc(canonical)}">`,
    ...alternates,
    `<link rel="icon" type="image/png" href="${esc(BASE)}favicon.png">`,
    `<link rel="alternate" type="application/rss+xml" title="${esc(site.name)}" href="${esc(absoluteUrl("/rss.xml", siteUrl))}">`,
    `<link rel="preconnect" href="https://fonts.googleapis.com">`,
    `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>`,
    meta("property", "og:site_name", site.name),
    meta("property", "og:locale", site.locale),
    meta("property", "og:locale:alternate", other ? otherSite.locale : undefined),
    meta("property", "og:type", head.type),
    meta("property", "og:title", head.title),
    meta("property", "og:description", head.description),
    meta("property", "og:url", canonical),
    meta("property", "og:image", image),
    meta("property", "og:image:alt", image ? head.imageAlt : undefined),
    meta("property", "article:published_time", head.publishedTime),
    meta("property", "article:modified_time", head.modifiedTime),
    meta("property", "article:section", head.section),
    ...(head.tags ?? []).map((tag) => meta("property", "article:tag", tag)),
    meta("name", "twitter:card", image ? "summary_large_image" : "summary"),
    meta("name", "twitter:title", head.title),
    meta("name", "twitter:description", head.description),
    meta("name", "twitter:image", image),
    ...head.jsonLd.map(
      (data) =>
        `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`,
    ),
  ]
    .filter(Boolean)
    .join("\n    ")
}
