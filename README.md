# anthropokentriko

Ιστολόγιο για την Τέχνη, τον Πολιτισμό, την Ιστορία και την Εκπαίδευση.
Live: https://manosstr.github.io/anthropokentriko/

Τα άρθρα είναι απλά αρχεία κειμένου (Markdown) στον φάκελο `content/articles/`. Δεν υπάρχει βάση δεδομένων.
Κάθε φορά που προστίθεται ή αλλάζει ένα άρθρο, το GitHub ξαναχτίζει το site σε περίπου 1 λεπτό και
προσθέτει αυτόματα όλο το SEO (τίτλους, περιγραφές, sitemap, RSS, δομημένα δεδομένα για το Google).

## Πώς δημοσιεύω ένα άρθρο

### Τρόπος 1: Pages CMS (προτείνεται)

1. Άνοιξε https://app.pagescms.org και συνδέσου με τον λογαριασμό GitHub.
   (Ο ιδιοκτήτης του repository πρέπει πρώτα να σε προσθέσει ως collaborator στο GitHub, ή να σε καλέσει μέσα από το Pages CMS.)
2. Διάλεξε το repository **anthropokentriko** → **Άρθρα** → **Add an entry**.
3. Συμπλήρωσε τα πεδία. Κάτω από το καθένα υπάρχει μια σύντομη εξήγηση για το τι κάνει στο Google.
4. Πάτα **Save**. Σε περίπου 1 λεπτό το άρθρο είναι online.

Για να το κρατήσεις κρυφό μέχρι να είναι έτοιμο, ενεργοποίησε το **Πρόχειρο**.

### Τρόπος 2: απευθείας στο GitHub

Αντέγραψε ένα από τα αρχεία στο `content/articles/`, άλλαξε τα πεδία στην αρχή (ανάμεσα στις γραμμές `---`) και το κείμενο, και κάνε commit.

### Μορφή αρχείου

```markdown
---
title: Ο τίτλος του άρθρου
description: 1–2 προτάσεις για το Google (120–160 χαρακτήρες).
date: 2026-11-04
category: Λογοτεχνία        # Τέχνη, Πολιτισμός, Ιστορία, Εκπαίδευση, Λογοτεχνία
tags: [Όμηρος, κλέος]
cover: /images/articles/eikona.jpg   # ή πλήρες https:// URL
cover_alt: Τι δείχνει η εικόνα
draft: false
---

Το κείμενο. **έντονα**, *πλάγια*, > παράθεμα, ## Υπότιτλος, υποσημείωση[^1].

[^1]: Το κείμενο της υποσημείωσης.
```

## Παραδείγματα για διαγραφή

Τα άρθρα «Όταν η σιωπή γίνεται εικόνα», «Μικρές ιστορίες μιας μεγάλης πόλης» και «Τι σημαίνει να μαθαίνουμε μαζί;»
είναι **παραδείγματα**. Διάγραψέ τα από το Pages CMS ή από τον φάκελο `content/articles/` όταν ανεβάσεις δικά σου.

## Πριν το δει το Google

Αυτή τη στιγμή το site είναι **κρυφό από τις μηχανές αναζήτησης** (προεπισκόπηση). Όταν είναι έτοιμο:

1. Στο `src/site.config.ts` συμπλήρωσε το όνομά σου (`author.name`), το βιογραφικό και τα social links.
2. Στο `.figma/make/site.json` άλλαξε `"index": false` σε `"index": true`.
3. Πρόσθεσε το site στο [Google Search Console](https://search.google.com/search-console) (επιλογή «URL prefix»,
   με τη διεύθυνση `https://manosstr.github.io/anthropokentriko/`) και υπόβαλε τον χάρτη
   `https://manosstr.github.io/anthropokentriko/sitemap.xml`. Το ίδιο και στο [Bing Webmaster Tools](https://www.bing.com/webmasters).

Οδηγός SEO σε απλά ελληνικά: [SEO-GUIDE.md](SEO-GUIDE.md).

## Αγγλική έκδοση

Η αγγλική έκδοση βρίσκεται στο `/en/` και χτίζεται αυτόματα μαζί με την ελληνική.

- Τα αγγλικά άρθρα είναι στο `content/articles-en/` (στο Pages CMS: **Άρθρα στα αγγλικά**).
- Στο πεδίο `translation_of` γράψε το τελευταίο κομμάτι της διεύθυνσης του ελληνικού άρθρου, π.χ. `to-kleos-ana-tous-aiones`. Έτσι το κουμπί EN / ΕΛ οδηγεί από τη μία μετάφραση στην άλλη.
- Αν ένα άρθρο δεν έχει μετάφραση, το κουμπί οδηγεί στην αρχική της άλλης γλώσσας.
- Τα κείμενα του μενού και των κουμπιών είναι στο `src/i18n.ts`.
- Τοπικά: `pnpm dev` (ελληνικά) ή `pnpm dev:en` (αγγλικά, στη διεύθυνση `/en/`).

## Δικό σου domain (προαιρετικό)

GitHub → repository → **Settings → Pages → Custom domain**. Το build προσαρμόζεται αυτόματα στη νέα διεύθυνση.

## Τι λείπει ακόμα

- Η φόρμα newsletter είναι μόνο οπτική. Χρειάζεται σύνδεση με μια δωρεάν υπηρεσία (π.χ. Buttondown, MailerLite).

---

## For developers

React 19 + Vite 8 + Tailwind v4, pre-rendered to static HTML.

- `content/articles/*.md`: articles (YAML frontmatter + Markdown, footnotes via marked-footnote)
- `plugins/content.ts`: Vite plugin that parses articles into `virtual:content` and runs the SEO checks
- `src/routes.ts`: URL → page data + SEO head; `src/seo.ts`: head tags; `src/feeds.ts`: sitemap/RSS/robots
- `src/entry-server.tsx` + `scripts/prerender.mjs`: write `dist/**/index.html`, `404.html`, `sitemap.xml`, `rss.xml`, `robots.txt`
- `src/main.tsx`: hydrates pre-rendered pages; in `pnpm dev` it renders client-side
- `.pages.yml`: Pages CMS config; `.github/workflows/deploy.yml`: build and deploy on push to `main`

```sh
pnpm dev        # local dev server
pnpm build      # client build + SSR build + prerender (env: BASE_PATH, SITE_URL)
pnpm typecheck
```
