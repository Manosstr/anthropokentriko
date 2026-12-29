import { useState, type ReactNode } from "react"
import { t } from "@/i18n"
import { OTHER_BASE, aboutPath, articlesPath, href, segments } from "@/lib/url"
import { otherSite, site } from "@/site.config"

const navLinks = [
  { label: t.topics, to: `${articlesPath}#${segments.topics}` },
  { label: t.articles, to: articlesPath },
  { label: t.about, to: aboutPath },
]

export function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4" fill="none">
      <path d="M5 12h14M14 7l5 5-5 5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  )
}

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <>
      anthropo
      <span className={`italic ${dark ? "text-[#d8ad91]" : "text-[#a34435]"}`}>kentriko</span>
    </>
  )
}

function LanguageLink({ otherPath }: { otherPath?: string }) {
  return (
    <a
      href={OTHER_BASE + (otherPath ?? "/").replace(/^\//, "")}
      lang={otherSite.language}
      hrefLang={otherSite.language}
      aria-label={t.switchLabel}
      title={t.switchLabel}
      className="grid h-11 min-w-11 place-items-center rounded-full border border-[#211f1b]/30 px-3 text-xs font-semibold tracking-[0.13em] hover:border-[#a34435] hover:text-[#a34435]"
    >
      {t.switchTo}
    </a>
  )
}

function Header({ otherPath }: { otherPath?: string }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-[#211f1b]/20 bg-[#f3efe7]">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-5 md:px-10 lg:px-14">
        <a
          href={href("/")}
          className="font-serif text-[clamp(1.4rem,7.5vw,1.8rem)] leading-none tracking-[-0.04em]"
          aria-label={`${site.name} – ${t.home}`}
        >
          <Logo />
        </a>
        <nav
          aria-label={t.mainNav}
          className="hidden items-center gap-9 text-xs font-semibold uppercase tracking-[0.13em] md:flex"
        >
          {navLinks.map((link) => (
            <a key={link.to} className="nav-link" href={href(link.to)}>
              {link.label}
            </a>
          ))}
          <LanguageLink otherPath={otherPath} />
        </nav>
        <div className="flex items-center gap-2 md:hidden">
        <LanguageLink otherPath={otherPath} />
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="grid size-11 place-items-center rounded-full border border-[#211f1b]/30"
          aria-label={menuOpen ? t.closeMenu : t.openMenu}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <span className="flex flex-col gap-1.5">
            <span className="h-px w-4 bg-current" />
            <span className="h-px w-4 bg-current" />
          </span>
        </button>
        </div>
      </div>
      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label={t.mainNav}
          className="flex flex-col border-t border-[#211f1b]/15 px-5 py-3 text-base font-semibold md:hidden"
        >
          {navLinks.map((link) => (
            <a
              key={link.to}
              href={href(link.to)}
              onClick={() => setMenuOpen(false)}
              className="py-3"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}

function Footer() {
  const socials = [
    { label: "Instagram", url: site.social.instagram },
    { label: "Facebook", url: site.social.facebook },
    { label: "TikTok", url: site.social.tiktok },
  ].filter((social) => social.url)

  return (
    <footer className="bg-[#191b18] text-[#f3efe7]">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 py-10 md:flex-row md:items-end md:justify-between md:px-10 lg:px-14">
        <div>
          <p className="font-serif text-3xl tracking-[-0.04em]">
            <Logo dark />
          </p>
          <p className="mt-2 text-xs text-[#aaa9a3]">{site.tagline}</p>
          <p className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[0.62rem] uppercase tracking-[0.14em] text-[#aaa9a3]">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.url}
                rel="me noopener"
                className="hover:text-[#d8ad91]"
              >
                {social.label}
              </a>
            ))}
            <a href={href("/rss.xml")} className="hover:text-[#d8ad91]">
              RSS
            </a>
          </p>
        </div>
        <p className="text-[0.62rem] uppercase tracking-[0.14em] text-[#858681]">
          © {new Date().getFullYear()} {site.name} · {t.motto}
        </p>
      </div>
    </footer>
  )
}

export function Layout({ children, otherPath }: { children: ReactNode; otherPath?: string }) {
  return (
    <div className="min-h-screen bg-[#f3efe7] text-[#211f1b]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#211f1b] focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        {t.skip}
      </a>
      <Header otherPath={otherPath} />
      <main id="main">{children}</main>
      <Footer />
    </div>
  )
}
