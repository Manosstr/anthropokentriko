// Builds both languages: Greek at the root of dist/, English in dist/en/.
// `node scripts/build.mjs --dev-en` starts the local dev server in English.
import { spawnSync } from "node:child_process"

function run(args, lang) {
  const result = spawnSync(process.execPath, args, {
    stdio: "inherit",
    env: { ...process.env, SITE_LANG: lang },
  })
  if (result.status !== 0) process.exit(result.status ?? 1)
}

const vite = "node_modules/vite/bin/vite.js"

if (process.argv.includes("--dev-en")) {
  run([vite], "en")
} else {
  for (const lang of ["el", "en"]) {
    const outDir = lang === "en" ? "dist/en" : "dist"
    run([vite, "build", "--outDir", outDir], lang)
    run([vite, "build", "--ssr", "src/entry-server.tsx", "--outDir", "dist-ssr"], lang)
    run(["scripts/prerender.mjs"], lang)
  }
}
