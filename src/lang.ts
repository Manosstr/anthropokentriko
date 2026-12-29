// The language of this build. `pnpm build` runs twice: once for Greek (site root)
// and once for English (/en/). Vite replaces process.env.SITE_LANG in the browser code.
export type Lang = "el" | "en"
export const lang: Lang = process.env.SITE_LANG === "en" ? "en" : "el"
export const isEn = lang === "en"
