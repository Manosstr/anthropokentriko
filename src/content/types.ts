export type Tag = { name: string; slug: string }

export type ArticleSummary = {
  slug: string
  title: string
  /** Part of the title shown in italics on its own line in the hero. */
  titleItalic?: string
  subtitle?: string
  description: string
  /** ISO date, e.g. 2026-10-27 */
  date: string
  dateLabel: string
  updated?: string
  /** Writer of this article, if different from the site author. */
  author?: string
  category: string
  categorySlug: string
  tags: Tag[]
  cover?: string
  coverAlt: string
  coverCaption?: string
  readingTime: number
  featured: boolean
  /** Slug of the same article in the other language, if it has been translated. */
  otherSlug?: string
}

export type TocItem = { id: string; text: string }

export type Article = ArticleSummary & {
  html: string
  excerpt: string
  toc: TocItem[]
  wordCount: number
}

export type Content = {
  articles: Article[]
  warnings: string[]
  /** Topics that have at least one published article in the other language. */
  otherCategories: string[]
}

export type CategoryInfo = { name: string; slug: string; count: number }
