import { weights } from "@/content/weights";
import { ordinals, standardLigatures } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "eb-garamond",
  name: "EB Garamond",
  dateAdded: "2026-11-02T19:22:41+01:00",
  category: "Serif",
  styles: "Variable",
  glyphCount: 3247,
  italic: true,
  smallcap: true,
  weights: weights(400, 500, 600, 700, 800),
  latestRelease: { version: "v1.002", date: "21 Feb 2026" },
  projectUrl: "https://github.com/octaviopardo/EBGaramond12",
  gFontsUrl: "https://fonts.google.com/specimen/EB+Garamond",
  creator: { name: "Georg Duffner & Octavio Pardo", url: "https://github.com/octaviopardo/EBGaramond12" },
  summary: "EB Garamond revives Garamont’s Renaissance types, with Granjon-inspired italics, small capitals, and variable weights for literary and academic publishing.",
  description: `Initiated in 2011 by Austrian designer Georg Duffner, EB Garamond is a scholarly open-source revival of Claude Garamont’s sixteenth-century types. Its name references the 1592 Egenolff-Berner specimen sheet from Frankfurt, which showcased Garamont’s romans alongside companion italics cut by Robert Granjon. Rather than sanding away Renaissance irregularities, Duffner aimed for historical fidelity—an effort later expanded by Spanish type designer Octavio Pardo to add heavier weights and broader contemporary utility.

Rooted in the Garalde old-style tradition, the typeface preserves the calligraphic proportions of early metal type. A restrained x-height paired with tall ascenders and deep descenders creates an airy, unhurried cadence across the line. Moderate stroke contrast follows a gentle diagonal stress anchored by softly cupped, bracketed serifs, while teardrop terminals on letters like <em>c</em>, <em>f</em>, and <em>r</em> and a high, slender crossbar on the lowercase <em>e</em> lend running text a warm, even texture.

What sets EB Garamond apart from more standardized commercial revivals is how faithfully it retains sixteenth-century character, most notably in its Granjon-derived italic. Drawn as a flowing cursive with varied angles of inclination and sweeping descenders, it delivers unmistakable contrast alongside the roman. Available as a variable font spanning five weights continuously from Regular to ExtraBold—each with a true italic—it pairs Renaissance warmth with modern hierarchy.

EB Garamond excels in books, academic monographs, poetry, and long-form digital essays where generous leading and margins give its tall extenders room to breathe; in digital layouts, it pairs comfortably with understated humanist or geometric sans-serifs. Released under the SIL Open Font License, it supports serious scholarly publishing with true small capitals, historical ligatures, proportional oldstyle figures, and wide script coverage across Latin, Cyrillic, polytonic Greek, and the International Phonetic Alphabet.`,
  fontFile: "/assets/fonts/eb-garamond/EBGaramond.woff2",
  features: [
    {
      type: "comparison", title: "Small Capitals", code: "font-feature-settings: 'smcp';",
      before: { features: { smcp: 0 } }, after: { features: { smcp: 1 } }, examples: ["Abcde"]
    },
    {
      type: "comparison", title: "Petite Capitals", code: "font-feature-settings: 'pcap';",
      before: { features: { pcap: 0 } }, after: { features: { pcap: 1 } }, examples: ["Abcde"]
    },
    standardLigatures(["ff", "fi", "fl", "ffi", "ffl"]),
    {
      type: "comparison", title: "Discretionary Ligatures", code: "font-feature-settings: 'dlig';",
      before: { features: { dlig: 0 } }, after: { features: { dlig: 1 } }, examples: ["Th", "ct", "st", "Qy"]
    },
    {
      type: "comparison", title: "Historical Ligatures", code: "font-feature-settings: 'hlig';",
      before: { features: { hlig: 0 } }, after: { features: { hlig: 1 } }, examples: ["ſt", "ſi", "ſſi"]
    },
    {
      type: "figures", title: "Figures",
      examples: [
        { text: "1234567890", label: "Tabular Lining (default)", options: { features: "normal" } },
        { text: "1234567890", label: "Proportional Lining: 'pnum'", options: { features: { pnum: 1 } } },
        { text: "1234567890", label: "Proportional Oldstyle: 'onum', 'pnum'", options: { features: { onum: 1, pnum: 1 } } },
        { text: "1234567890", label: "Tabular Oldstyle: 'onum', 'tnum'", options: { features: { onum: 1, tnum: 1 } } },
        { text: "1/2 3/4", label: "Fractions: 'frac'", options: { features: { frac: 1 } } },
        { text: "123", reference: "H", label: "Numerators: 'numr'", options: { features: { numr: 1 } } },
        { text: "123", reference: "H", label: "Denominators: 'dnom'", options: { features: { dnom: 1 } } },
        { text: "123", reference: "H", label: "Subscripts: 'subs'", options: { features: { subs: 1 } } },
        { text: "123", reference: "H", label: "Scientific Inferiors: 'sinf'", options: { features: { sinf: 1 } } },
        { text: "123", reference: "H", label: "Superscripts: 'sups'", options: { features: { sups: 1 } } }
      ]
    },
    ordinals(["1st", "3a"]),
    {
      type: "comparison", title: "Swashes", code: "font-feature-settings: 'swsh';",
      before: { italic: true, features: { swsh: 0 } }, after: { italic: true, features: { swsh: 1 } }, examples: ["ABC", "QRS"]
    },
    {
      type: "comparison", title: "Stylistic Sets", code: "font-feature-settings: 'ss--';",
      examples: [
        { text: "abc", label: "'ss01' · Petite capitals", after: { features: { ss01: 1 } } },
        { text: "ok", label: "'ss02' · Symbols", after: { features: { ss02: 1 } } },
        { text: "arrowright", label: "'ss03' · Arrows", after: { features: { ss03: 1 } } },
        { text: "*()", label: "'ss04' · Ornaments", after: { features: { ss04: 1 } } },
        { text: "ß", label: "'ss05' · Alternate eszett", after: { features: { ss05: 1 } } },
        { text: "Q", label: "'ss06' · Long-tailed Q", after: { features: { ss06: 1 } } },
        { text: "Jjs", label: "'ss07' · Historical forms", after: { features: { ss07: 1 } } }
      ]
    }
  ]
};

export default typeface;
