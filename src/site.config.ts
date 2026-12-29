// Ρυθμίσεις του site. Άλλαξε εδώ όνομα, περιγραφή, συγγραφέα και social links.
// Site settings: name, description, author and social links live here.

import { lang } from "./lang"

const el = {
  name: "anthropokentriko",
  tagline: "Τέχνη · Πολιτισμός · Ιστορία · Εκπαίδευση",
  // Εμφανίζεται στο Google για την αρχική σελίδα (ιδανικά 120–160 χαρακτήρες).
  description:
    "Άρθρα για την τέχνη, τον πολιτισμό, την ιστορία και την εκπαίδευση: φιλολογικές ματιές στις λέξεις, τα κείμενα και τις ιδέες που μας διαμορφώνουν.",
  language: "el",
  locale: "el_GR",
  // Συμπλήρωσε το όνομά σου για να εμφανίζεσαι ως συγγραφέας στο Google.
  author: {
    name: "",
    bio: "Φιλόλογος. Γράφει για τις λέξεις, τα κείμενα και τους ανθρώπους πίσω από αυτά.",
  },
  // Οι θεματικές ενότητες. Τα άρθρα διαλέγουν μία από αυτές.
  categories: ["Τέχνη", "Πολιτισμός", "Ιστορία", "Εκπαίδευση", "Λογοτεχνία"],
  social: {
    instagram: "",
    facebook: "",
    tiktok: "",
  },
  about:
    "Μία ψηφιακή φωλιά σκέψεων που φιλοξενεί την Τέχνη, τον Πολιτισμό, την Ιστορία, την Εκπαίδευση.",
}

// Αγγλική έκδοση (/en/) · English version. Οι θεματικές έχουν την ίδια σειρά με τις ελληνικές.
const en: typeof el = {
  ...el,
  tagline: "Art · Culture · History · Education",
  description:
    "Essays on art, culture, history and education: a philologist’s look at the words, texts and ideas that shape us, from Homer to the present day.",
  language: "en",
  locale: "en_GB",
  author: {
    name: el.author.name,
    bio: "She writes about words, texts and the people behind them.",
  },
  categories: ["Art", "Culture", "History", "Education", "Literature"],
  about: "A digital nest of thoughts, home to Art, Culture, History and Education.",
}

export const site = lang === "en" ? en : el
/** The same settings in the other language, used to link the two versions. */
export const otherSite = lang === "en" ? el : en
