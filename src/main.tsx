import React from "react"
import ReactDOM from "react-dom/client"
import App from "./App"
import { BASE } from "./lib/url"
import type { PageData } from "./routes"
import "./index.css"

const root = document.getElementById("root")!
const dataElement = document.getElementById("__PAGE_DATA__")

if (dataElement) {
  // Production: the page was pre-rendered at build time. Attach React to the
  // existing HTML instead of re-rendering it.
  const data = JSON.parse(dataElement.textContent || "{}") as PageData
  if (data.type === "article") {
    // The article body is already in the HTML; reuse it instead of shipping it twice.
    data.article.html = document.querySelector("[data-article-html]")?.innerHTML ?? ""
  }
  ReactDOM.hydrateRoot(
    root,
    <React.StrictMode>
      <App data={data} />
    </React.StrictMode>,
  )
} else {
  // Development (and plain SPA builds): build the page in the browser.
  Promise.all([import("virtual:content"), import("./routes")]).then(
    ([{ default: content }, { resolvePage }]) => {
      const basePath = new URL(BASE, window.location.origin).pathname
      const path = window.location.pathname.startsWith(basePath)
        ? window.location.pathname.slice(basePath.length - 1)
        : window.location.pathname
      const page = resolvePage(path, content, new URL(BASE, window.location.origin).href)
      document.title = page.head.title
      ReactDOM.createRoot(root).render(
        <React.StrictMode>
          <App data={page.data} />
        </React.StrictMode>,
      )
      if (window.location.hash) document.querySelector(window.location.hash)?.scrollIntoView()
    },
  )
}
