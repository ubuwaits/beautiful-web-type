import { weights } from "@/content/weights";
import { ordinals, standardLigatures } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "crimson-pro",
  name: "Crimson Pro",
  dateAdded: "2020-05-23T18:23:36+02:00",
  category: "Serif",
  styles: "Variable",
  glyphCount: 833,
  italic: true,
  weights: weights(200, 300, 400, 500, 700, 800, 900),
  latestRelease: {
    version: "v1.004",
    date: "8 Oct 2026"
  },
  projectUrl: "https://github.com/Fonthausen/CrimsonPro",
  gFontsUrl: "https://fonts.google.com/specimen/Crimson+Pro",
  creator: {
    name: "Jacques Le Bailly",
    url: "http://baronvonfonthausen.com"
  },
  summary: "Crimson Pro is Jacques Le Bailly’s redrawing of Crimson Text, a warm Garalde serif with cursive italics and small capitals for books and editorial reading.",
  description: `Commissioned by Google and released in January 2019, Crimson Pro was developed by Dutch type designer Jacques Le Bailly to overhaul Sebastian Kosch’s earlier open-source Crimson projects. Synthesizing Kosch’s 2009 Crimson design and his later redraw, Crimson Prime, into a single authoritative family, Le Bailly refined glyph balance, color, and legibility for modern publishing. Built in the Garamond-inspired old-style tradition, it adapts classical book proportions into a sturdier reading face suited to both print and digital screens.

Grounded in the Garalde lineage, its letterforms pair moderate stroke contrast and gentle diagonal stress with rounder, more open proportions than its predecessor. Softly bracketed serifs steady the eye along the baseline, while generous counters, wide apertures, and teardrop terminals on letters like <em>c</em>, <em>f</em>, and <em>r</em> keep small sizes clear. Set in running copy, those refinements produce an even, warm-grey texture that holds up comfortably across long paragraphs.

What separates Crimson Pro from the original Crimson Text—which leaned closer to a display cut with a limited weight range—is its sturdier text construction and expanded variable weight axis (<code>wght</code>). Spanning eight named weights continuously from Extra Light (200) to Black (900) across separate upright and italic variable files, it shifts smoothly from delicate display titles to dense body copy. Its true cursive italic moves briskly against the roman, offering clear contrast for emphasis, citations, and dialogue.

Crimson Pro excels in ebooks, textbooks, academic monographs, and long-form editorial websites, pairing effortlessly with clean grotesques or humanist sans-serifs for UI labels and captions. Released under the SIL Open Font License with Latin and Vietnamese coverage, it includes ligatures, fractions, and both lining and oldstyle figures in proportional and tabular widths—though unlike some traditional book suites, it omits true small capitals and an optical-size axis.`,
  fontFile: "/assets/fonts/crimson-pro/CrimsonPro-Roman-VF.woff2",
  features: [
    standardLigatures(["ffi", "fl"], { contextual: true }),
    {
      type: "comparison",
      title: "Discretionary Ligatures",
      code: "font-feature-settings: 'dlig';",
      before: { features: { dlig: 0 } },
      after: { features: { dlig: 1 } },
      examples: ["fj", "Th", "fĳ"]
    },
    {
      type: "figures",
      title: "Figures",
      options: { direction: "auto" },
      examples: [
        { text: "1234567890", label: "Proportional Lining (default)", options: { features: "normal" } },
        { text: "1234567890", label: "Tabular Lining: 'lnum', 'tnum'", options: { features: { lnum: 1, tnum: 1 } } },
        { text: "1234567890", label: "Proportional Oldstyle: 'onum'", options: { features: { onum: 1 } } },
        { text: "1234567890", label: "Tabular Oldstyle: 'onum', 'tnum'", options: { features: { onum: 1, tnum: 1 } } },
        { text: "1/2 3/4", label: "Fractions: 'frac'", options: { features: { frac: 1 } } },
        { text: "123", label: "Numerators: 'numr'", reference: "H", options: { features: { numr: 1 } } },
        { text: "123", label: "Denominators: 'dnom'", reference: "H", options: { features: { dnom: 1 } } },
        { text: "123", label: "Subscripts: 'subs'", reference: "H", options: { features: { subs: 1 } } },
        { text: "123", label: "Scientific Inferiors: 'sinf'", reference: "H", options: { features: { sinf: 1 } } },
        { text: "123", label: "Superscripts: 'sups'", reference: "H", options: { features: { sups: 1 } } }
      ]
    },
    ordinals(["3a", "4o", "No."]),
    {
      type: "comparison",
      title: "Stylistic Sets",
      code: "font-feature-settings: 'ss--';",
      before: { italic: true, features: { ss01: 0 } },
      after: { features: { ss01: 1 }, italic: true },
      examples: [{ text: "j", label: "'ss01' · Italic" }]
    }
  ],
};

export default typeface;
