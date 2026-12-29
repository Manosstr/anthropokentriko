import { ArrowIcon } from "@/components/Layout"
import { AboutBand, Newsletter } from "@/components/Sections"
import { t } from "@/i18n"
import { href } from "@/lib/url"
import { site } from "@/site.config"

export function AboutPage() {
  return (
    <>
      <section className="mx-auto max-w-[1440px] px-5 pt-14 pb-20 md:px-10 lg:px-14 lg:pt-20">
        <p className="mb-8 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[#a34435]">
          {t.about}
        </p>
        <h1 className="max-w-4xl font-serif text-[clamp(3.4rem,8vw,7rem)] leading-[0.9] tracking-[-0.055em]">
          {t.aboutTitle[0]}
          <br />
          <span className="italic">{t.aboutTitle[1]}</span>
        </h1>
        <div className="article-body mt-14 max-w-[720px]">
          <p className="lead">
            {t.aboutText(site.name, site.author.name, site.author.bio)}
          </p>
        </div>
      </section>
      <AboutBand withLink={false} />
      <Newsletter />
    </>
  )
}

export function NotFoundPage() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 lg:px-14 lg:py-36">
      <p className="mb-8 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[#a34435]">
        {t.error}
      </p>
      <h1 className="font-serif text-[clamp(3.4rem,8vw,7rem)] leading-[0.9] tracking-[-0.055em]">
        {t.notFoundTitle[0]}
        <br />
        <span className="italic">{t.notFoundTitle[1]}</span>
      </h1>
      <a href={href("/")} className="read-link mt-12 border-b border-[#211f1b]/40 pb-2">
        {t.backHome} <ArrowIcon />
      </a>
    </section>
  )
}
