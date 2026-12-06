import { weights } from "@/content/weights";
import { ordinals, standardLigatures } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "ibm-plex-serif",
  name: "IBM Plex Serif",
  dateAdded: "2018-10-30T16:54:09+01:00",
  category: "Serif",
  styles: 16,
  glyphCount: 1054,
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
    version: "v2.0.0",
    date: "2 Feb 2026"
  },
  projectUrl: "https://github.com/IBM/plex",
  gFontsUrl: "https://fonts.google.com/specimen/IBM+Plex+Serif",
  creator: {
    name: "Mike Abbink & Bold Monday",
    url: "https://boldmonday.com"
  },
  summary: "IBM Plex Serif brings the Plex family’s engineered details to a transitional serif, with true italics and small capitals for editorial and technical publishing.",
  description: `Directed by Mike Abbink in collaboration with Dutch foundry Bold Monday and released open-source in 2017, IBM Plex Serif is the editorial serif counterpart in IBM’s Plex superfamily. Drawing on nineteenth-century Scotch Roman and transitional book types alongside IBM’s industrial design heritage, it gives the system a structured voice for long-form prose, reports, and technical publications. Rather than chasing classic Old Style softness, it pairs literary proportions with crisp, engineered geometry.

Its anatomy balances clear stroke contrast and rectangular or softly bracketed serifs with generous apertures and open counters. Signature 45-degree chamfers at inner stroke junctions echo the broader Plex system, while rounded ball or drop terminals and balanced proportions keep lines clear in both print and screen reading. Set in running copy, it weaves a steady, authoritative grey texture that holds up cleanly across editorial layouts.

What sets IBM Plex Serif apart is its true cursive italic paired with a broad eight-weight range spanning Thin to Bold. Instead of a mechanical slant, the italic uses distinct terminals and lively movement to give clear contrast for citations, emphasis, and dialogue, backed by OpenType alternates for characters like <em>a</em>, <em>g</em>, and zero. Available in both static styles and variable font formats, it maintains consistent hierarchy across headlines and body text.

IBM Plex Serif excels in long-form editorial articles, white papers, books, reports, and display headings, pairing naturally with IBM Plex Sans for UI and body copy and IBM Plex Mono for code or tables. Released under the SIL Open Font License with extensive Latin, Cyrillic, Greek, and Vietnamese coverage, it supports varied typographic settings with lining and oldstyle figures.`,
  familyFaces: [
    "IBM Plex Mono",
    "IBM Plex Sans",
    "IBM Plex Sans Condensed"
  ],
  fontFile: "/assets/fonts/ibm-plex-serif/IBMPlexSerif-Regular.woff2",
  features: [
    standardLigatures(["fi", "fl"], { contextual: true }),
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
        { text: "ѝ", label: "'ss06'", before: { features: { ss06: 0 } }, after: { features: { ss06: 1 } } }
      ]
    }
  ],
};

export default typeface;
