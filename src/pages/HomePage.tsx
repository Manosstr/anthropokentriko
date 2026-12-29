import { ArrowIcon } from "@/components/Layout"
import {
  AboutBand,
  ArticleGrid,
  Hero,
  Newsletter,
  SectionHeading,
  TopicsList,
} from "@/components/Sections"
import { articlePath, href } from "@/lib/url"
import type { PageData } from "@/routes"
import { site } from "@/site.config"

export function HomePage({ data }: { data: Extract<PageData, { type: "home" }> }) {
  const { featured, recent, categories } = data

  return (
    <>
      <h1 className="sr-only">
        {site.name} – {site.tagline}
      </h1>
      {featured ? (
        <>
          <Hero kicker="Ιστορία · Ιδέες · Άνθρωπος" article={featured} as="h2" linkTitle />
          <section className="mx-auto grid max-w-[1352px] gap-10 px-5 py-12 md:px-10 md:py-24 lg:grid-cols-[minmax(0,1fr)_200px] lg:px-14 xl:grid-cols-[180px_minmax(0,720px)_1fr]">
            <div className="hidden xl:block" />
            <div className="article-body">
              <p className="lead">{featured.excerpt}</p>
              <a
                href={href(articlePath(featured.slug))}
                className="read-link mt-10 border-b border-[#211f1b]/40 pb-2 font-sans"
              >
                Διάβασε ολόκληρο το άρθρο <ArrowIcon />
              </a>
            </div>
            <aside id="topics" className="border-t border-[#211f1b]/15 pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <p className="mb-6 text-[0.64rem] font-semibold uppercase tracking-[0.18em] text-[#777168]">
                Θεματικές
              </p>
              <TopicsList categories={categories} />
            </aside>
          </section>
        </>
      ) : (
        <section className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 lg:px-14">
          <p className="font-serif text-4xl italic">Τα πρώτα άρθρα έρχονται σύντομα.</p>
        </section>
      )}

      <AboutBand />

      {recent.length > 0 && (
        <section
          id="recent"
          className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 lg:px-14 lg:py-28"
        >
          <SectionHeading
            kicker="Από το αρχείο"
            title="Πρόσφατα άρθρα"
            aside={
              <a href={href("/arthra/")} className="hover:text-[#a34435]">
                Όλα τα άρθρα →
              </a>
            }
          />
          <ArticleGrid articles={recent} />
        </section>
      )}

      <Newsletter />
    </>
  )
}
