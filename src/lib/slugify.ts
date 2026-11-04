// Turns Greek (including polytonic) or Latin text into a clean URL slug,
// e.g. "Το «κλέος» ανά τους αιώνες" -> "to-kleos-ana-tous-aiones".

const digraphs: [RegExp, string][] = [
  [/ου/g, "ou"],
  [/αυ/g, "av"],
  [/ευ/g, "ev"],
  [/μπ/g, "mp"],
  [/ντ/g, "nt"],
  [/γκ/g, "gk"],
  [/γγ/g, "ng"],
]

const letters: Record<string, string> = {
  α: "a",
  β: "v",
  γ: "g",
  δ: "d",
  ε: "e",
  ζ: "z",
  η: "i",
  θ: "th",
  ι: "i",
  κ: "k",
  λ: "l",
  μ: "m",
  ν: "n",
  ξ: "x",
  ο: "o",
  π: "p",
  ρ: "r",
  σ: "s",
  ς: "s",
  τ: "t",
  υ: "y",
  φ: "f",
  χ: "ch",
  ψ: "ps",
  ω: "o",
}

export function slugify(input: string): string {
  let text = input
    .normalize("NFD")
    .replace(/[\u0300-\u036f\u0342\u0343\u0345]/g, "")
    .toLowerCase()
  for (const [pattern, value] of digraphs) text = text.replace(pattern, value)
  text = text.replace(/[α-ως]/g, (char) => letters[char] ?? "")
  return text
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
}

/** Lowercase and strip accents so search matches "κλεος" to "κλέος". */
export function normalizeForSearch(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f\u0342\u0343\u0345]/g, "")
    .toLowerCase()
}
