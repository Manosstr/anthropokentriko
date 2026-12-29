import { useEffect, useState } from "react"
import {
  ArticleGrid,
  Breadcrumbs,
  Hero,
  Newsletter,
  SectionHeading,
  TopicsList,
} from "@/components/Sections"
import { href, tagPath } from "@/lib/url"
import type { PageData } from "@/routes"

function ShareLinks({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false)
  const [canShare, setCanShare] = useState(false)

  // navigator.share only exists in the browser, so check after hydration.
  useEffect(() => setCanShare(typeof navigator.share === "function"), [])

  const copy = async () => {
    await navigator.clipboard?.writeText(url)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  const encoded = encodeURIComponent(url)
  return (
    <div className="flex flex-wrap gap-x-4 gap-y-2 lg:flex-col lg:items-start">
      {canShare && (
        <button
          onClick={() => navigator.share({ title, url }).catch(() => {})}
          className="social-link text-left"
        >
          Κοινοποίηση
        </button>
      )}
      <a
        className="social-link"
        href={`https://www.facebook.com/sharer/sharer.php?u=${encoded}`}
        target="_blank"
        rel="noopener"
      >
        Facebook
      </a>
      <a
        className="social-link"
        href={`https://x.com/intent/post?url=${encoded}&text=${encodeURIComponent(title)}`}
        target="_blank"
        rel="noopener"
      >
        X
      </a>
      <a
        className="social-link"
        href={`mailto:?subject=${encodeURIComponent(title)}&body=${encoded}`}
      >
        Email
      </a>
      <button onClick={copy} className="social-link text-left" aria-live="polite">
        {copied ? "Αντιγράφηκε" : "Αντιγραφή συνδέσμου"}
      </button>
    </div>
  )
}

export function ArticlePage({ data }: { data: Extract<PageData, { type: "article" }> }) {
  const { article, related, categories, url, crumbs } = data

  return (
    <>
      <Hero
        kicker={<Breadcrumbs crumbs={crumbs} showCurrent={false} />}
        article={article}
        as="h1"
      />

      <section className="mx-auto grid max-w-[1352px] gap-10 px-5 py-12 md:px-10 md:py-24 lg:grid-cols-[150px_minmax(0,1fr)_170px] lg:gap-8 lg:px-14 xl:grid-cols-[180px_minmax(0,720px)_1fr] xl:gap-10">
        <aside className="lg:sticky lg:top-8 lg:self-start">
          <p className="mb-5 text-[0.64rem] font-semibold uppercase tracking-[0.18em] text-[#777168]">
            Μοιράσου το άρθρο
          </p>
          <ShareLinks url={url} title={article.title} />
        </aside>

        <article className="min-w-0">
          {article.toc.length > 0 && (
            <nav aria-label="Περιεχόμενα" className="mb-12 border-y border-[#211f1b]/20 py-6">
              <p className="mb-4 text-[0.64rem] font-semibold uppercase tracking-[0.18em] text-[#777168]">
                Περιεχόμενα
              </p>
              <ol className="list-decimal space-y-2 pl-5 font-serif text-lg">
                {article.toc.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} className="hover:text-[#a34435]">
                      {item.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          <div
            className="article-body"
            data-article-html
            dangerouslySetInnerHTML={{ __html: article.html }}
          />

          {article.tags.length > 0 && (
            <div className="mt-14 border-y border-[#211f1b]/20 py-7">
              <p className="text-sm font-medium">
                Λέξεις-κλειδιά:{" "}
                {article.tags.map((tag, index) => (
                  <span key={tag.slug}>
                    {index > 0 && ", "}
                    <a
                      href={href(tagPath(tag.slug))}
                      className="font-normal text-[#706a61] underline-offset-4 hover:text-[#a34435] hover:underline"
                    >
                      {tag.name}
                    </a>
                  </span>
                ))}
              </p>
              {article.updated && article.updated !== article.date && (
                <p className="mt-3 text-xs text-[#777168]">
                  Τελευταία ενημέρωση: <time dateTime={article.updated}>{article.updated}</time>
                </p>
              )}
            </div>
          )}
        </article>

        <aside className="border-t border-[#211f1b]/15 pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6 xl:pl-8">
          <p className="mb-6 text-[0.64rem] font-semibold uppercase tracking-[0.18em] text-[#777168]">
            Θεματικές
          </p>
          <TopicsList categories={categories} active={article.categorySlug} />
        </aside>
      </section>

      {related.length > 0 && (
        <section className="mx-auto max-w-[1440px] border-t border-[#211f1b]/20 px-5 py-20 md:px-10 lg:px-14 lg:py-28">
          <SectionHeading kicker="Συνέχισε την ανάγνωση" title="Σχετικά άρθρα" />
          <ArticleGrid articles={related} />
        </section>
      )}

      <Newsletter />
    </>
  )
}
