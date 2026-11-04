// Used only at build time by scripts/prerender.mjs to write one HTML file per page.
import { renderToString } from "react-dom/server"
import content from "virtual:content"
import App from "./App"
import { buildRobots, buildRss, buildSitemap } from "./feeds"
import { listPaths, resolvePage } from "./routes"
import { renderHead } from "./seo"

export const warnings = content.warnings
export const paths = () => listPaths(content)
export const sitemap = (siteUrl: string) => buildSitemap(content, siteUrl)
export const rss = (siteUrl: string) => buildRss(content, siteUrl)
export const robots = buildRobots

export function render(path: string, siteUrl: string, indexing: boolean) {
  const page = resolvePage(path, content, siteUrl)
  const html = renderToString(<App data={page.data} />)
  const clientData =
    page.data.type === "article"
      ? { ...page.data, article: { ...page.data.article, html: "" } }
      : page.data
  return {
    html,
    head: renderHead(page.head, siteUrl, indexing),
    data: JSON.stringify(clientData).replace(/</g, "\\u003c"),
  }
}
