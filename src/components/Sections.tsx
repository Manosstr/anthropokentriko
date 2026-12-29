import { useState, type FormEvent, type ReactNode } from "react"
import type { ArticleSummary, CategoryInfo } from "@/content/types"
import { articlePath, categoryPath, href } from "@/lib/url"
import { site } from "@/site.config"
import { ArrowIcon } from "./Layout"

type HeroProps = {
  kicker: ReactNode
  article: ArticleSummary
  as: "h1" | "h2"
  linkTitle?: boolean
  children?: ReactNode
}

/** The large title + cover image from the original design. */
export function Hero({ kicker, article, as: Heading, linkTitle, children }: HeroProps) {
  const italic = article.titleItalic
  const first = italic ? article.title.slice(0, -italic.length).trim() : article.title
  const long = article.title.length > 42
  const title = (
    <>
      {first}
      {italic && (
        <>
          <br />
          <span className="italic">{italic}</span>
        </>
      )}
    </>
  )

  return (
    <section className="mx-auto max-w-[1440px] px-5 pt-12 md:px-10 md:pt-16 lg:px-14 lg:pt-20">
      <div className="grid items-end gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <div className="mb-8 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[#a34435]">
            {kicker}
          </div>
          <Heading
            className={`max-w-4xl font-serif tracking-[-0.055em] [overflow-wrap:anywhere] ${
              long
                ? "text-[clamp(2.4rem,11vw,2.8rem)] leading-[1] md:text-[clamp(2.8rem,6vw,5.6rem)] md:leading-[0.95]"
                : "text-[clamp(3rem,15vw,4.2rem)] leading-[0.9] md:text-[clamp(4.2rem,9vw,8.5rem)] md:leading-[0.83]"
            }`}
          >
            {linkTitle ? (
              <a href={href(articlePath(article.slug))} className="hover:text-[#a34435]">
                {title}
              </a>
            ) : (
              title
            )}
          </Heading>
        </div>
        <div className="border-t border-[#211f1b]/25 pt-6 lg:mb-2">
          <p className="font-serif text-xl italic text-[#5c5952]">
            {article.subtitle ?? article.description}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-[0.67rem] font-semibold uppercase tracking-[0.14em]">
            <time dateTime={article.date}>{article.dateLabel}</time>
            {article.author && <span>{article.author}</span>}
            <span>{article.readingTime} λεπτά ανάγνωσης</span>
          </div>
          {children}
        </div>
      </div>

      {article.cover && (
        <figure className="relative mt-10 h-[60vh] max-h-[460px] min-h-[300px] md:mt-14 md:max-h-[760px] md:min-h-[480px] overflow-hidden bg-[#6e2f28]">
          <img
            src={article.cover}
            alt={article.coverAlt}
            fetchPriority="high"
            className="size-full object-cover object-[center_25%]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent" />
          {article.coverCaption && (
            <figcaption className="absolute right-5 bottom-5 bg-[#f3efe7] px-4 py-3 text-[0.62rem] uppercase tracking-[0.12em] sm:right-8 sm:bottom-8">
              {article.coverCaption}
            </figcaption>
          )}
        </figure>
      )}
    </section>
  )
}

export function ArticleCard({ article }: { article: ArticleSummary }) {
  const url = href(articlePath(article.slug))
  return (
    <article className="group">
      <a
        href={url}
        className="block overflow-hidden bg-[#ddd5c8]"
        tabIndex={-1}
        aria-hidden="true"
      >
        {article.cover ? (
          <img
            src={article.cover}
            alt={article.coverAlt}
            loading="lazy"
            decoding="async"
            className="aspect-[4/5] w-full object-cover grayscale-[20%] transition duration-700 group-hover:scale-[1.025]"
          />
        ) : (
          <div className="grid aspect-[4/5] w-full place-items-center font-serif text-6xl italic text-[#a34435]/40">
            {article.title.charAt(0)}
          </div>
        )}
      </a>
      <div className="pt-5">
        <p className="mb-3 text-[0.64rem] font-semibold uppercase tracking-[0.17em] text-[#a34435]">
          <a href={href(categoryPath(article.categorySlug))} className="hover:underline">
            {article.category}
          </a>
        </p>
        <h3 className="font-serif text-3xl leading-[1.08] tracking-[-0.02em]">
          <a href={url} className="hover:text-[#a34435]">
            {article.title}
          </a>
        </h3>
        <p className="mt-4 text-xs uppercase tracking-[0.1em] text-[#777168]">
          <time dateTime={article.date}>{article.dateLabel}</time>
        </p>
      </div>
    </article>
  )
}

export function ArticleGrid({ articles }: { articles: ArticleSummary[] }) {
  return (
    <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 md:grid-cols-3 lg:gap-x-10 lg:gap-y-16">
      {articles.map((article) => (
        <ArticleCard key={article.slug} article={article} />
      ))}
    </div>
  )
}

export function SectionHeading({
  kicker,
  title,
  aside,
  as: Heading = "h2",
}: {
  kicker: string
  title: string
  aside?: ReactNode
  as?: "h1" | "h2"
}) {
  return (
    <div className="mb-12 flex flex-wrap items-end justify-between gap-x-6 gap-y-4 border-b border-[#211f1b]/20 pb-6">
      <div>
        <p className="mb-3 text-[0.67rem] font-semibold uppercase tracking-[0.18em] text-[#a34435]">
          {kicker}
        </p>
        <Heading className="font-serif text-[clamp(2.5rem,11vw,3rem)] leading-none tracking-[-0.035em] [overflow-wrap:anywhere] sm:text-6xl">{title}</Heading>
      </div>
      {aside && (
        <span className="font-serif text-lg italic text-[#777168]">{aside}</span>
      )}
    </div>
  )
}

export function TopicsList({ categories, active }: { categories: CategoryInfo[]; active?: string }) {
  return (
    <div className="flex flex-col">
      {categories.map((category, index) => (
        <a
          key={category.slug}
          href={href(categoryPath(category.slug))}
          aria-current={active === category.slug ? "page" : undefined}
          className={`flex items-center justify-between border-t border-[#211f1b]/15 py-4 font-serif text-xl hover:text-[#a34435] ${
            active === category.slug ? "text-[#a34435]" : ""
          }`}
        >
          {category.name}
          <span className="font-sans text-[0.62rem] text-[#777168]">
            {String(index + 1).padStart(2, "0")}
          </span>
        </a>
      ))}
    </div>
  )
}

export function AboutBand({ withLink = true }: { withLink?: boolean }) {
  return (
    <section id="about" className="bg-[#243129] text-[#f3efe7]">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-20 md:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:px-14 lg:py-28">
        <p className="text-[0.67rem] font-semibold uppercase tracking-[0.18em] text-[#d8ad91]">
          Η ιδέα πίσω από το περιοδικό
        </p>
        <div>
          <p className="font-serif text-[clamp(2.5rem,5vw,4.7rem)] leading-[1.04] tracking-[-0.035em]">
            {site.about}
          </p>
          {withLink && (
            <a href={href("/sxetika/")} className="read-link mt-10 border-b border-[#f3efe7]/40 pb-2">
              Ανακάλυψε περισσότερα <ArrowIcon />
            </a>
          )}
        </div>
      </div>
    </section>
  )
}

export function Newsletter() {
  const [subscribed, setSubscribed] = useState(false)
  const subscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubscribed(true)
  }

  return (
    <section className="border-t border-[#211f1b]/20">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-16 md:px-10 lg:grid-cols-2 lg:px-14 lg:py-20">
        <div>
          <p className="mb-4 text-[0.67rem] font-semibold uppercase tracking-[0.18em] text-[#a34435]">
            Το γράμμα μας
          </p>
          <h2 className="font-serif text-4xl tracking-[-0.03em]">Ιδέες που αξίζει να μείνουν.</h2>
        </div>
        <div>
          {subscribed ? (
            <p className="border-t border-[#211f1b]/25 pt-5 font-serif text-2xl italic text-[#a34435]">
              Ευχαριστούμε. Θα τα ξαναπούμε σύντομα.
            </p>
          ) : (
            <form onSubmit={subscribe} className="flex flex-col gap-3 sm:flex-row">
              <label className="sr-only" htmlFor="email">
                Διεύθυνση email
              </label>
              <input
                id="email"
                type="email"
                required
                placeholder="Η διεύθυνση email σου"
                className="min-w-0 flex-1 border border-[#211f1b]/35 bg-transparent px-5 py-4 text-sm outline-none placeholder:text-[#777168] focus:border-[#a34435]"
              />
              <button className="bg-[#a34435] px-7 py-4 text-[0.67rem] font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#7f3127]">
                Εγγραφή
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

export function Breadcrumbs({
  crumbs,
  showCurrent = true,
}: {
  crumbs: { name: string; path: string }[]
  /** When false, the last crumb (usually the page title shown as h1) is hidden. */
  showCurrent?: boolean
}) {
  const visible = showCurrent ? crumbs : crumbs.slice(0, -1)
  return (
    <nav aria-label="Διαδρομή">
      <ol className="flex flex-wrap items-center gap-x-2">
        {visible.map((crumb, index) => (
          <li key={crumb.path} className="flex items-center gap-x-2">
            {index > 0 && <span aria-hidden="true">·</span>}
            {showCurrent && index === visible.length - 1 ? (
              <span aria-current="page">{crumb.name}</span>
            ) : (
              <a href={href(crumb.path)} className="hover:underline">
                {crumb.name}
              </a>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
