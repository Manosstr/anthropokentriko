import { Layout } from "./components/Layout"
import { ArticlePage } from "./pages/ArticlePage"
import { HomePage } from "./pages/HomePage"
import { ListingPage } from "./pages/ListingPage"
import { AboutPage, NotFoundPage } from "./pages/SimplePages"
import type { PageData } from "./routes"

export default function App({ data }: { data: PageData }) {
  return (
    <Layout otherPath={data.otherPath}>
      {data.type === "home" && <HomePage data={data} />}
      {data.type === "article" && <ArticlePage data={data} />}
      {data.type === "listing" && <ListingPage data={data} />}
      {data.type === "about" && <AboutPage />}
      {data.type === "notfound" && <NotFoundPage />}
    </Layout>
  )
}
