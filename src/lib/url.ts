import { isEn } from "../lang"

/** Base path of the site, e.g. "/" locally or "/anthropokentriko/" on GitHub Pages. */
export const BASE = import.meta.env.BASE_URL

/** Base path of the other language: Greek lives at the root, English under en/. */
export const OTHER_BASE = isEn ? BASE.replace(/en\/$/, "") : BASE + "en/"

/** Site address of the other language. */
export const otherSiteUrl = (siteUrl: string) =>
  isEn ? siteUrl.replace(/en\/$/, "") : siteUrl + "en/"

/** Prefix an internal path with the base path: href("/arthra/") */
export function href(path: string) {
  return BASE + path.replace(/^\//, "")
}

/** Absolute URL for canonical links and social previews. */
export function absoluteUrl(pathOrUrl: string, siteUrl: string) {
  return new URL(pathOrUrl.replace(/^\//, ""), siteUrl).href
}

/** Absolute URL for an asset that already includes the base path (e.g. covers). */
export function absoluteAssetUrl(resolved: string, siteUrl: string) {
  return new URL(resolved, siteUrl).href
}

const segmentsFor = (en: boolean) =>
  en
    ? { articles: "articles", category: "topic", tag: "tag", about: "about", topics: "topics" }
    : { articles: "arthra", category: "thematiki", tag: "etiketa", about: "sxetika", topics: "thematikes" }

export const segments = segmentsFor(isEn)
export const otherSegments = segmentsFor(!isEn)

export const articlesPath = `/${segments.articles}/`
export const aboutPath = `/${segments.about}/`
export const articlePath = (slug: string) => `/${segments.articles}/${slug}/`
export const categoryPath = (slug: string) => `/${segments.category}/${slug}/`
export const tagPath = (slug: string) => `/${segments.tag}/${slug}/`
