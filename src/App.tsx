import { FormEvent, useState } from "react"

const recentArticles = [
  {
    topic: "Τέχνη",
    title: "Όταν η σιωπή γίνεται εικόνα",
    date: "19 Οκτωβρίου 2026",
    image:
      "https://images.unsplash.com/photo-1600173293426-65190a24be72?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=900",
    alt: "Μαρμάρινο άγαλμα γυναίκας",
  },
  {
    topic: "Ιστορία",
    title: "Μικρές ιστορίες μιας μεγάλης πόλης",
    date: "12 Οκτωβρίου 2026",
    image:
      "https://images.unsplash.com/photo-1572780639748-7a06927ef6df?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=900",
    alt: "Λευκό μαρμάρινο άγαλμα σε μουσείο",
  },
  {
    topic: "Εκπαίδευση",
    title: "Τι σημαίνει να μαθαίνουμε μαζί;",
    date: "3 Οκτωβρίου 2026",
    image:
      "https://images.unsplash.com/photo-1574359587026-daf1bfd26baa?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=900",
    alt: "Λεπτομέρεια αρχαίου γλυπτού",
  },
]

const articleParagraphs = [
  <>
    Ανά τους αιώνες, η έννοια του <strong>«κλέους»</strong> —του υπέρτατου
    επαίνου και της δόξας που εξασφάλιζαν οι πολεμιστές κατόπιν μιας περιφανούς
    νίκης ή ενός ένδοξου θανάτου— δεν έχει αλλάξει μόνο θέση στην κλίμακα των
    ανθρωπίνων αξιών, αλλά έχει μεταβληθεί ριζικά και ως προς το περιεχόμενό
    της.
  </>,
  <>
    Στον Όμηρο για παράδειγμα, το <strong>«κλέος ἄφθιτον»</strong> (η άφθαρτη
    δόξα) αποδεικνύεται για τον πολεμιστή πολυτιμότερο κι από την ίδια του την
    ύπαρξη· μια αξία ανυπέρβλητη, την οποία υπηρέτησε πιστά ο Αχιλλέας. Καθώς
    γνώριζε καλά τη διπλή μοίρα που τον περίμενε, κλήθηκε να επιλέξει ανάμεσα σε
    δύο αντίρροπα μονοπάτια: είτε να επιστρέψει στην πατρίδα του, εξασφαλίζοντας
    μια ήρεμη και μακρόβια ζωή, η οποία όμως θα βυθιζόταν στην αφάνεια, είτε να
    συγκρουστεί στην Τροία, σφραγίζοντας έτσι τον πολυπόθητο ηρωικό θάνατο.
    Βέβαια, η πρώτη απομυθοποίηση έρχεται στη μεταγενέστερη Οδύσσεια, όπου ο
    ήρωας παρουσιάζεται στον Άδη να μετανοεί γι’ αυτή του την επιλογή.
  </>,
  <>
    Από την πλευρά του, ο Έκτορας, παραβλέποντας τις σπαρακτικές παρακλήσεις της
    γυναίκας του, Ανδρομάχης, να αποφύγει την αναμέτρηση με τον Αχιλλέα —καθώς ο
    χαμός του ήταν προδιαγεγραμμένος— επέλεξε συνειδητά τον δρόμο της θυσίας.
    Για τον ίδιο, η ανδρεία αποτελούσε κομμάτι της ανατροφής του και η υποχώρηση
    θα ισοδυναμούσε με ανεπανόρθωτη δειλία.
  </>,
  <>
    Αυτό το ομηρικό ιδεώδες γύρω από το κλέος του θανάτου αρχίζει να κλονίζεται
    τον 7ο αιώνα π.Χ., όταν οι λυρικοί ποιητές μετατοπίζουν το ενδιαφέρον στην
    επίγεια απόλαυση και στο βίωμα της στιγμής, υποβαθμίζοντας τη μεταθανάτια
    φήμη. Ο Αρχίλοχος, χαρακτηριστικά, δεν διστάζει να ομολογήσει σε ποίημά του
    ότι υπήρξε ρίψασπις, ενώ ο Σιμωνίδης ο Κείος επικρίνει ανοιχτά την αγωνιώδη
    επιδίωξη του μεταθανάτιου επαίνου.
  </>,
  <>
    Κατά την κλασική εποχή (5ος αι. π.Χ.), η αμφισβήτηση κορυφώνεται στο θέατρο.
    Ο Ευριπίδης στην <em>Ιφιγένεια εν Αυλίδι</em> προτάσσει το μεγαλείο μιας
    ταπεινής καθημερινότητας έναντι του ένδοξου θανάτου, ενώ στην <em>Ελένη</em>{" "}
    περνά ένα βαθύ αντιπολεμικό μήνυμα, παρουσιάζοντας τους Έλληνες να μάχονται
    για ένα απατηλό είδωλο, δηλαδή για το απόλυτο τίποτα.
  </>,
  <>
    Προσεγγίζοντας τη σύγχρονη εποχή, η έννοια του «κλέους» μετεξελίσσεται στην
    επιστήμη, την τέχνη και την κοινωνική προσφορά, όπου η δόξα μεταφράζεται
    πλέον ως πνευματική κληρονομιά και ουσιαστικό αποτύπωμα. Την ίδια στιγμή,
    όμως, η υστεροφημία αναζητείται συχνά στα μέσα κοινωνικής δικτύωσης και τους
    αλγορίθμους, όπου η προβολή παραμένει εφήμερη και προσωρινή. Σε έναν κόσμο
    όπου όλοι μαθαίνονται και όλοι ξεχνιούνται, η ομηρική αναζήτηση της
    αθανασίας παραμένει επίκαιρη· μόνο που σήμερα, το δικό μας «κλέος ἄφθιτον»
    δεν κρίνεται από τον τρόπο που πεθαίνουμε…
  </>,
]

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4" fill="none">
      <path d="M5 12h14M14 7l5 5-5 5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [subscribed, setSubscribed] = useState(false)
  const [copied, setCopied] = useState(false)

  const subscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubscribed(true)
  }

  const copyArticle = async () => {
    await navigator.clipboard?.writeText(window.location.href)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div className="min-h-screen bg-[#f3efe7] text-[#211f1b]">
      <header className="border-b border-[#211f1b]/20 bg-[#f3efe7]">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-5 md:px-10 lg:px-14">
          <a
            href="#"
            className="font-serif text-[1.8rem] leading-none tracking-[-0.04em]"
          >
            anthropo<span className="italic text-[#a34435]">kentriko</span>
          </a>
          <nav className="hidden items-center gap-9 text-xs font-semibold uppercase tracking-[0.13em] md:flex">
            <a className="nav-link" href="#topics">
              Θέματα
            </a>
            <a className="nav-link" href="#recent">
              Πρόσφατα άρθρα
            </a>
            <a className="nav-link" href="#about">
              Σχετικά
            </a>
          </nav>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="grid size-10 place-items-center rounded-full border border-[#211f1b]/30 md:hidden"
            aria-label="Άνοιγμα μενού"
            aria-expanded={menuOpen}
          >
            <span className="flex flex-col gap-1.5">
              <span className="h-px w-4 bg-current" />
              <span className="h-px w-4 bg-current" />
            </span>
          </button>
        </div>
        {menuOpen && (
          <nav className="flex flex-col gap-4 border-t border-[#211f1b]/15 px-5 py-6 text-sm font-semibold md:hidden">
            <a href="#topics" onClick={() => setMenuOpen(false)}>
              Θέματα
            </a>
            <a href="#recent" onClick={() => setMenuOpen(false)}>
              Πρόσφατα άρθρα
            </a>
            <a href="#about" onClick={() => setMenuOpen(false)}>
              Σχετικά
            </a>
          </nav>
        )}
      </header>

      <main>
        <section className="mx-auto max-w-[1440px] px-5 pt-12 md:px-10 md:pt-16 lg:px-14 lg:pt-20">
          <div className="grid items-end gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <p className="mb-8 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[#a34435]">
                Ιστορία · Ιδέες · Άνθρωπος
              </p>
              <h1 className="max-w-4xl font-serif text-[clamp(4.2rem,9vw,8.5rem)] leading-[0.83] tracking-[-0.055em]">
                Το «κλέος»
                <br />
                <span className="italic">ανά τους αιώνες</span>
              </h1>
            </div>
            <div className="border-t border-[#211f1b]/25 pt-6 lg:mb-2">
              <p className="font-serif text-xl italic text-[#5c5952]">
                Από την ομηρική αθανασία στην εφήμερη δόξα των αλγορίθμων.
              </p>
              <div className="mt-6 flex items-center justify-between text-[0.67rem] font-semibold uppercase tracking-[0.14em]">
                <span>27 Οκτωβρίου 2026</span>
                <span>8 λεπτά ανάγνωσης</span>
              </div>
            </div>
          </div>

          <figure className="relative mt-14 h-[60vh] min-h-[480px] max-h-[760px] overflow-hidden bg-[#6e2f28]">
            <img
              src="https://images.unsplash.com/photo-1571033690858-b336bfa1dd0f?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=88&w=1800"
              alt="Αρχαιοελληνικό άγαλμα άνδρα σε βαθύ κόκκινο φόντο"
              className="size-full object-cover object-[center_25%]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent" />
            <figcaption className="absolute right-5 bottom-5 bg-[#f3efe7] px-4 py-3 text-[0.62rem] uppercase tracking-[0.12em] sm:right-8 sm:bottom-8">
              Η δόξα ως ανθρώπινη ανάγκη
            </figcaption>
          </figure>
        </section>

        <section className="mx-auto grid max-w-[1240px] gap-10 px-5 py-16 md:px-10 md:py-24 lg:grid-cols-[180px_minmax(0,720px)_1fr] lg:px-0">
          <aside className="lg:sticky lg:top-8 lg:self-start">
            <p className="mb-5 text-[0.64rem] font-semibold uppercase tracking-[0.18em] text-[#777168]">
              Μοιράσου το άρθρο
            </p>
            <div className="flex flex-wrap gap-2 lg:flex-col lg:items-start">
              {["Instagram", "Facebook", "TikTok"].map((network) => (
                <a key={network} href="#" className="social-link">
                  {network}
                </a>
              ))}
              <button onClick={copyArticle} className="social-link text-left">
                {copied ? "Αντιγράφηκε" : "Αντιγραφή συνδέσμου"}
              </button>
            </div>
          </aside>

          <article className="article-body">
            {articleParagraphs.map((paragraph, index) => (
              <p key={index} className={index === 0 ? "lead" : ""}>
                {paragraph}
              </p>
            ))}
            <div className="mt-14 border-y border-[#211f1b]/20 py-7">
              <p className="text-sm font-medium">
                Λέξεις-κλειδιά:{" "}
                <span className="font-normal text-[#706a61]">
                  κλέος, Όμηρος, Αχιλλέας, αρχαία Ελλάδα, υστεροφημία
                </span>
              </p>
            </div>
          </article>

          <aside
            id="topics"
            className="hidden border-l border-[#211f1b]/15 pl-8 lg:block"
          >
            <p className="mb-6 text-[0.64rem] font-semibold uppercase tracking-[0.18em] text-[#777168]">
              Θεματικές
            </p>
            <div className="flex flex-col">
              {[
                "Τέχνη",
                "Πολιτισμός",
                "Ιστορία",
                "Εκπαίδευση",
                "Λογοτεχνία",
              ].map((topic, index) => (
                <a
                  key={topic}
                  href="#recent"
                  className="flex items-center justify-between border-t border-[#211f1b]/15 py-4 font-serif text-xl hover:text-[#a34435]"
                >
                  {topic}
                  <span className="font-sans text-[0.62rem] text-[#777168]">
                    0{index + 1}
                  </span>
                </a>
              ))}
            </div>
          </aside>
        </section>

        <section id="about" className="bg-[#243129] text-[#f3efe7]">
          <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-20 md:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:px-14 lg:py-28">
            <p className="text-[0.67rem] font-semibold uppercase tracking-[0.18em] text-[#d8ad91]">
              Η ιδέα πίσω από το περιοδικό
            </p>
            <div>
              <p className="font-serif text-[clamp(2.5rem,5vw,4.7rem)] leading-[1.04] tracking-[-0.035em]">
                Μία ψηφιακή φωλιά σκέψεων που φιλοξενεί την Τέχνη, τον
                Πολιτισμό, την Ιστορία, την Εκπαίδευση.
              </p>
              <a
                href="#recent"
                className="read-link mt-10 border-b border-[#f3efe7]/40 pb-2"
              >
                Ανακάλυψε περισσότερα <ArrowIcon />
              </a>
            </div>
          </div>
        </section>

        <section
          id="recent"
          className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 lg:px-14 lg:py-28"
        >
          <div className="mb-12 flex items-end justify-between border-b border-[#211f1b]/20 pb-6">
            <div>
              <p className="mb-3 text-[0.67rem] font-semibold uppercase tracking-[0.18em] text-[#a34435]">
                Από το αρχείο
              </p>
              <h2 className="font-serif text-5xl tracking-[-0.035em] sm:text-6xl">
                Πρόσφατα άρθρα
              </h2>
            </div>
            <span className="hidden font-serif text-lg italic text-[#777168] sm:block">
              Σκέψεις για όσα μας διαμορφώνουν
            </span>
          </div>
          <div className="grid gap-10 md:grid-cols-3">
            {recentArticles.map((article, index) => (
              <article key={article.title} className="group">
                <a href="#" className="block overflow-hidden bg-[#ddd5c8]">
                  <img
                    src={article.image}
                    alt={article.alt}
                    className={`aspect-[4/5] w-full object-cover grayscale-[20%] transition duration-700 group-hover:scale-[1.025] ${
                      index === 2 ? "object-left" : ""
                    }`}
                  />
                </a>
                <div className="pt-5">
                  <p className="mb-3 text-[0.64rem] font-semibold uppercase tracking-[0.17em] text-[#a34435]">
                    {article.topic}
                  </p>
                  <h3 className="font-serif text-3xl leading-[1.08] tracking-[-0.02em]">
                    <a href="#" className="hover:text-[#a34435]">
                      {article.title}
                    </a>
                  </h3>
                  <p className="mt-4 text-xs uppercase tracking-[0.1em] text-[#777168]">
                    {article.date}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="border-t border-[#211f1b]/20">
          <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-16 md:px-10 lg:grid-cols-2 lg:px-14 lg:py-20">
            <div>
              <p className="mb-4 text-[0.67rem] font-semibold uppercase tracking-[0.18em] text-[#a34435]">
                Το γράμμα μας
              </p>
              <h2 className="font-serif text-4xl tracking-[-0.03em]">
                Ιδέες που αξίζει να μείνουν.
              </h2>
            </div>
            <div>
              {subscribed ? (
                <p className="border-t border-[#211f1b]/25 pt-5 font-serif text-2xl italic text-[#a34435]">
                  Ευχαριστούμε. Θα τα ξαναπούμε σύντομα.
                </p>
              ) : (
                <form
                  onSubmit={subscribe}
                  className="flex flex-col gap-3 sm:flex-row"
                >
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
      </main>

      <footer className="bg-[#191b18] text-[#f3efe7]">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 py-10 md:flex-row md:items-end md:justify-between md:px-10 lg:px-14">
          <div>
            <p className="font-serif text-3xl tracking-[-0.04em]">
              anthropo<span className="italic text-[#d8ad91]">kentriko</span>
            </p>
            <p className="mt-2 text-xs text-[#aaa9a3]">
              Τέχνη · Πολιτισμός · Ιστορία · Εκπαίδευση
            </p>
          </div>
          <p className="text-[0.62rem] uppercase tracking-[0.14em] text-[#858681]">
            © 2026 anthropokentriko · Με επίκεντρο τον άνθρωπο
          </p>
        </div>
      </footer>
    </div>
  )
}
