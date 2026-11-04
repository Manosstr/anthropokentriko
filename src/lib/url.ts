/** Base path of the site, e.g. "/" locally or "/anthropokentriko/" on GitHub Pages. */
export const BASE = import.meta.env.BASE_URL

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

export const articlePath = (slug: string) => `/arthra/${slug}/`
export const categoryPath = (slug: string) => `/thematiki/${slug}/`
export const tagPath = (slug: string) => `/etiketa/${slug}/`
