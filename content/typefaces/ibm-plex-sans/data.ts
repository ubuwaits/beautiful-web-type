import { weights } from "@/content/weights";
import { ordinals, standardLigatures } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "ibm-plex-sans",
  name: "IBM Plex Sans",
  dateAdded: "2018-10-31T12:37:32+01:00",
  category: "Sans-Serif",
  styles: 16,
  glyphCount: 1025,
  italic: true,
  weights: weights(
    100,
    { weight: 200, name: "Extra-Light" },
    300,
    400,
    { weight: 450, name: "Text" },
    500,
    { weight: 600, name: "Semi-Bold" },
    700
  ),
  latestRelease: {
    version: "v3.201",
    date: "10 Jan 2025"
  },
  projectUrl: "https://github.com/IBM/plex",
  gFontsUrl: "https://fonts.google.com/specimen/IBM+Plex+Sans",
  creator: {
    name: "Mike Abbink & Bold Monday",
    url: "https://boldmonday.com"
  },
  summary: "IBM Plex Sans combines industrial details with humanist curves and true italics, offering eight weights for interfaces, documentation, and editorial layouts.",
  description: `Directed by Mike Abbink in collaboration with Dutch foundry Bold Monday (Paul van der Laan and Pieter van Rosmalen) and released open-source in 2017, IBM Plex Sans was created to give IBM a distinct typographic identity in place of Helvetica. Anchored in IBM’s engineering heritage and the industrial clarity of early computing, it balances human warmth with technical precision. Rather than settling for cold corporate neutrality, the design pairs grotesque proportions with subtle calligraphic movement suited to modern interfaces and editorial systems.

Rooted in a grotesque skeleton inspired by Franklin Gothic, IBM Plex Sans features a generous x-height, wide apertures, and open interior counters that stay legible at small sizes and on low-resolution screens. Subtle chiseled transitions and engineered chamfers where strokes meet add crisp industrial character without crowding the forms. Across running text, those balanced proportions produce an orderly, even grey texture that feels composed and credible.

What sets IBM Plex Sans apart is its expressive true cursive italic paired with a versatile superfamily architecture. Instead of a mechanical slant, the italic adopts distinct terminals, single-storey forms, and a livelier posture that adds clear contrast for emphasis and captions. Spanning eight named weights from Thin to Bold—plus variable support across weight and width—it anchors a broad system alongside IBM Plex Serif, IBM Plex Mono, and dedicated script companions for Arabic, Devanagari, Greek, Hebrew, Thai, Hangul, and Japanese.

IBM Plex Sans excels in product interfaces, dashboards, technical documentation, corporate branding, and editorial layouts that mix structured data with prose. Its middle weights handle UI copy and long paragraphs cleanly while heavier weights anchor headings, pairing seamlessly with IBM Plex Serif and IBM Plex Mono. Released under the SIL Open Font License with extensive multilingual coverage, it includes tabular and oldstyle figures alongside standard typographic extras.`,
  familyFaces: [
    "IBM Plex Mono",
    "IBM Plex Sans Condensed",
    "IBM Plex Serif"
  ],
  fontFile: "/assets/fonts/ibm-plex-sans/IBMPlexSans-Regular.woff2",
  features: [
    standardLigatures(["fi"], { contextual: true }),
    {
      type: "figures",
      title: "Figures",
      options: { direction: "auto" },
      examples: [
        { text: "1234567890", label: "Tabular Lining (default)", options: { features: "normal" } },
        { text: "1234567890", label: "Tabular Oldstyle: 'onum'", options: { features: { onum: 1 } } },
        { text: "1/2 3/4", label: "Fractions: 'frac'", options: { features: { frac: 1 } } },
        { text: "0", label: "Slashed Zero: 'zero'", options: { features: { zero: 1 } } },
        { text: "123", label: "Numerators: 'numr'", reference: "H", options: { features: { numr: 1 } } },
        { text: "123", label: "Denominators: 'dnom'", reference: "H", options: { features: { dnom: 1 } } },
        { text: "123", label: "Subscripts: 'subs'", reference: "H", options: { features: { subs: 1 } } },
        { text: "123", label: "Scientific Inferiors: 'sinf'", reference: "H", options: { features: { sinf: 1 } } },
        { text: "123", label: "Superscripts: 'sups'", reference: "H", options: { features: { sups: 1 } } }
      ]
    },
    ordinals(["3a", "4o"]),
    {
      type: "comparison",
      title: "Stylistic Sets",
      code: "font-feature-settings: 'ss--';",
      examples: [
        { text: "a", label: "'ss01'", before: { features: { ss01: 0 } }, after: { features: { ss01: 1 } } },
        { text: "g", label: "'ss02'", before: { features: { ss02: 0 } }, after: { features: { ss02: 1 } } },
        { text: "0", label: "'ss03'", before: { features: { ss03: 0 } }, after: { features: { ss03: 1 } } },
        { text: "0", label: "'ss04'", before: { features: { ss04: 0 } }, after: { features: { ss04: 1 } } },
        { text: "ß", label: "'ss05'", before: { features: { ss05: 0 } }, after: { features: { ss05: 1 } } },
        { text: "ДЖК", label: "'ss06'", before: { features: { ss06: 0 } }, after: { features: { ss06: 1 } } }
      ]
    }
  ],
};

export default typeface;
