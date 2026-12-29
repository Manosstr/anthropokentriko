// Writes a real HTML file for every page (great for SEO), plus sitemap.xml,
// rss.xml, robots.txt and 404.html. Runs after `vite build` and the SSR build.
import fs from "node:fs/promises"
import path from "node:path"
import { pathToFileURL } from "node:url"

const root = process.cwd()
const isEn = process.env.SITE_LANG === "en"
const dist = path.join(root, isEn ? "dist/en" : "dist")
const ssrDir = path.join(root, "dist-ssr")

const siteJson = JSON.parse(
  await fs.readFile(path.join(root, ".figma/make/site.json"), "utf8"),
)
// Indexing is controlled by "robots.index" in .figma/make/site.json.
const indexing = siteJson.robots?.index !== false

const basePath = process.env.FIGMA_PUBLIC_URL
  ? `${process.env.FIGMA_PUBLIC_URL}/`
  : process.env.BASE_PATH || "/"
let siteUrl =
  process.env.SITE_URL ||
  (/^https?:\/\//.test(basePath)
    ? basePath
    : `http://localhost:4173${basePath}`)
if (!siteUrl.endsWith("/")) siteUrl += "/"
if (isEn) siteUrl += "en/"

const ssr = await import(
  pathToFileURL(path.join(ssrDir, "entry-server.js")).href
)

// Remove the site-wide tags from the template; every page gets its own below.
const template = (await fs.readFile(path.join(dist, "index.html"), "utf8"))
  .replace(/<title>[\s\S]*?<\/title>\s*/, "")
  .replace(
    /<meta (?:name|property)="(?:description|robots|og:[^"]+|twitter:[^"]+)"[^>]*>\s*/g,
    "",
  )
  .replace(/<link rel="icon"[^>]*>\s*/g, "")

function page(route) {
  const { html, head, data } = ssr.render(route, siteUrl, indexing)
  return template
    .replace("</head>", `  ${head}\n  </head>`)
    .replace(
      '<div id="root"></div>',
      `<div id="root">${html}</div>\n    <script type="application/json" id="__PAGE_DATA__">${data}</script>`,
    )
}

async function write(file, contents) {
  const target = path.join(dist, file)
  await fs.mkdir(path.dirname(target), { recursive: true })
  await fs.writeFile(target, contents)
}

const routes = ssr.paths()
for (const route of routes) {
  await write(path.join(route, "index.html"), page(route))
}
await write("404.html", page("/404/"))
await write("sitemap.xml", ssr.sitemap(siteUrl))
await write("rss.xml", ssr.rss(siteUrl))
// Only the robots.txt at the root of the domain counts; it lists both sitemaps.
if (isEn) await fs.rm(path.join(dist, "robots.txt"), { force: true })
else await write("robots.txt", ssr.robots(siteUrl, indexing))
await fs.rm(ssrDir, { recursive: true, force: true })

console.log(`\n✓ ${routes.length} σελίδες δημιουργήθηκαν για ${siteUrl}`)
console.log(
  indexing
    ? "✓ Ορατό στο Google (robots.index = true)"
    : "• Κρυφό από το Google (robots.index = false στο .figma/make/site.json)",
)

if (ssr.warnings.length) {
  console.log(`\nΣυμβουλές SEO (${ssr.warnings.length}):`)
  for (const warning of ssr.warnings) console.log(`  • ${warning}`)
  if (process.env.GITHUB_ACTIONS)
    for (const warning of ssr.warnings)
      console.log(`::warning title=SEO::${warning}`)
}
