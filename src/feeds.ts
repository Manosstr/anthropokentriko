import type { Content } from "./content/types"
import { absoluteUrl, articlePath } from "./lib/url"
import { listPaths } from "./routes"
import { site } from "./site.config"

function xml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
}

export function buildSitemap(content: Content, siteUrl: string) {
  const lastmod = new Map(
    content.articles.map((a) => [articlePath(a.slug), a.updated ?? a.date]),
  )
  const newest = content.articles[0]?.updated ?? content.articles[0]?.date
  const urls = listPaths(content).map((path) => {
    const date = lastmod.get(path) ?? newest
    return `  <url><loc>${xml(absoluteUrl(path, siteUrl))}</loc>${
      date ? `<lastmod>${date}</lastmod>` : ""
    }</url>`
  })
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`
}

export function buildRss(content: Content, siteUrl: string) {
  const items = content.articles.slice(0, 30).map((a) => {
    const url = absoluteUrl(articlePath(a.slug), siteUrl)
    return `    <item>
      <title>${xml(a.title)}</title>
      <link>${xml(url)}</link>
      <guid isPermaLink="true">${xml(url)}</guid>
      <pubDate>${new Date(`${a.date}T09:00:00Z`).toUTCString()}</pubDate>
      <category>${xml(a.category)}</category>
      <description>${xml(a.description)}</description>
    </item>`
  })
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${xml(site.name)}</title>
    <link>${xml(siteUrl)}</link>
    <description>${xml(site.description)}</description>
    <language>${site.language}</language>
    <atom:link href="${xml(absoluteUrl("/rss.xml", siteUrl))}" rel="self" type="application/rss+xml"/>
${items.join("\n")}
  </channel>
</rss>
`
}

export function buildRobots(siteUrl: string, indexing: boolean) {
  return indexing
    ? `User-agent: *\nAllow: /\n\nSitemap: ${absoluteUrl("/sitemap.xml", siteUrl)}\nSitemap: ${absoluteUrl("/en/sitemap.xml", siteUrl)}\n`
    : "User-agent: *\nDisallow: /\n"
}
