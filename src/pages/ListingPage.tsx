import { useMemo, useState } from "react"
import { ArticleGrid, Breadcrumbs, SectionHeading } from "@/components/Sections"
import { normalizeForSearch } from "@/lib/slugify"
import { categoryPath, href } from "@/lib/url"
import type { PageData } from "@/routes"

export function ListingPage({ data }: { data: Extract<PageData, { type: "listing" }> }) {
  const [query, setQuery] = useState("")

  const results = useMemo(() => {
    const words = normalizeForSearch(query).split(/\s+/).filter(Boolean)
    if (!words.length) return data.articles
    return data.articles.filter((article) => {
      const haystack = normalizeForSearch(
        [
          article.title,
          article.subtitle,
          article.description,
          article.category,
          ...article.tags.map((t) => t.name),
        ].join(" "),
      )
      return words.every((word) => haystack.includes(word))
    })
  }, [query, data.articles])

  return (
    <section className="mx-auto max-w-[1440px] px-5 py-14 md:px-10 lg:px-14 lg:py-20">
      <div className="mb-8 text-[0.64rem] font-semibold uppercase tracking-[0.18em] text-[#777168]">
        <Breadcrumbs crumbs={data.crumbs} />
      </div>
      <SectionHeading
        as="h1"
        kicker={data.kicker}
        title={data.title}
        aside={`${data.articles.length} ${data.articles.length === 1 ? "άρθρο" : "άρθρα"}`}
      />
      {data.intro && (
        <p className="-mt-4 mb-10 max-w-2xl font-serif text-xl italic text-[#5c5952]">
          {data.intro}
        </p>
      )}

      {data.searchable && (
        <div className="mb-14 grid gap-8 lg:grid-cols-[1fr_1fr]">
          <div>
            <label
              htmlFor="search"
              className="mb-3 block text-[0.64rem] font-semibold uppercase tracking-[0.18em] text-[#777168]"
            >
              Αναζήτηση
            </label>
            <input
              id="search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="π.χ. Όμηρος, κλέος, εκπαίδευση…"
              className="w-full border border-[#211f1b]/35 bg-transparent px-5 py-4 font-serif text-lg outline-none placeholder:text-[#777168] focus:border-[#a34435]"
            />
          </div>
          <div id="thematikes">
            <p className="mb-3 text-[0.64rem] font-semibold uppercase tracking-[0.18em] text-[#777168]">
              Θεματικές
            </p>
            <div className="flex flex-wrap gap-2">
              {data.categories.map((category) => (
                <a
                  key={category.slug}
                  href={href(categoryPath(category.slug))}
                  className="border border-[#211f1b]/30 px-4 py-3 font-serif text-lg hover:border-[#a34435] hover:text-[#a34435]"
                >
                  {category.name}{" "}
                  <span className="font-sans text-[0.62rem] text-[#777168]">{category.count}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {results.length ? (
        <ArticleGrid articles={results} />
      ) : (
        <p className="font-serif text-2xl italic text-[#5c5952]" aria-live="polite">
          Δεν βρέθηκαν άρθρα για «{query}».
        </p>
      )}
    </section>
  )
}
