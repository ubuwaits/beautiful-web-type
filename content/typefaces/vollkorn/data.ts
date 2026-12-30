import { weights } from "@/content/weights";
import { ordinals, standardLigatures } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "vollkorn",
  name: "Vollkorn",
  dateAdded: "2018-10-15",
  category: "Serif",
  styles: 12,
  glyphCount: 2303,
  italic: true,
  smallcap: true,
  weights: weights(400, 500, { weight: 600, name: "SemiBold" }, 700, { weight: 800, name: "ExtraBold" }, 900),
  latestRelease: {
    version: "v5.001",
    date: "1 Dec 2021"
  },
  projectUrl: "https://github.com/FAlthausen/Vollkorn-Typeface",
  gFontsUrl: "https://fonts.google.com/specimen/Vollkorn",
  creator: {
    name: "Friedrich Althausen",
    url: "https://friedrichalthausen.de/"
  },
  summary: "Vollkorn is Friedrich Althausen’s sturdy text serif, with dark strokes, broad counters, small capitals, and cursive italics for literary and editorial reading.",
  description: `Friedrich Althausen released Vollkorn in 2005 while studying at the Bauhaus-Universität Weimar. The name is German for whole grain. It’s an apt choice for a typeface intended for everyday reading, with a dark, substantial appearance even in Regular.

Much of that color comes from the serifs. They widen as they meet the stems and extend well along the baseline, particularly on the lowercase <em>i</em> and <em>n</em>. The broad openings inside the letters keep a paragraph from looking crowded, even with so much ink on the page.

The family grew from two styles to six weights, each with a cursive italic. Rounded terminals and changes of direction give the italic a noticeably different rhythm from the roman. The default oldstyle figures vary in height, so a year set in the middle of a sentence blends into the line.

Vollkorn works well in books and journals with a mix of narrative and reference material. Small capitals can pick out abbreviations in the text, and tabular lining figures keep columns of numbers in order. A little extra space between lines helps balance the dark strokes in a wide column.`,
  fontFile: "/assets/fonts/vollkorn/Vollkorn-Regular.woff2",
  features: [
    standardLigatures(["ff", "ffi", "ffl", "fi", "fl"], { contextual: true }),
    {
      type: "comparison",
      title: "Discretionary Ligatures",
      code: "font-feature-settings: 'dlig';",
      before: { features: { dlig: 0 } },
      after: { features: { dlig: 1 } },
      examples: ["ch", "ct", "st", "Th"]
    },
    {
      type: "comparison",
      title: "Contextual Alternates",
      code: "font-feature-settings: 'calt';",
      before: { features: { calt: 0 } },
      after: { features: { calt: 1 } },
      examples: ["fä", "RT", "ff!", "AAß"]
    },
    {
      type: "figures",
      title: "Figures",
      options: { direction: "auto" },
      examples: [
        { text: "1234567890", label: "Proportional Oldstyle (default)", options: { features: "normal" } },
        { text: "1234567890", label: "Proportional Lining: 'lnum'", options: { features: { lnum: 1 } } },
        { text: "1234567890", label: "Tabular Lining: 'lnum', 'tnum'", options: { features: { lnum: 1, tnum: 1 } } },
        { text: "1234567890", label: "Tabular Oldstyle: 'onum', 'tnum'", options: { features: { onum: 1, tnum: 1 } } },
        { text: "1/2 3/4", label: "Fractions: 'frac'", options: { features: { frac: 1 } } },
        { text: "0", label: "Slashed Zero: 'zero'", options: { features: { zero: 1 } } },
        { text: "123", label: "Numerators: 'numr'", reference: "H", options: { features: { numr: 1 } } },
        { text: "123", label: "Denominators: 'dnom'", reference: "H", options: { features: { dnom: 1 } } },
        { text: "123", label: "Subscripts: 'subs'", reference: "H", options: { features: { subs: 1 } } },
        { text: "123", label: "Superscripts: 'sups'", reference: "H", options: { features: { sups: 1 } } }
      ]
    },
    ordinals(["3a", "4o", "No."]),
    {
      type: "comparison",
      title: "Stylistic Sets",
      code: "font-feature-settings: 'ss--';",
      examples: [
        { text: "agjM", label: "'ss01'", before: { features: { ss01: 0 } }, after: { features: { ss01: 1 } } },
        { text: "юѝ", label: "'ss04'", before: { features: { ss04: 0 } }, after: { features: { ss04: 1 } } },
        { text: "б", label: "'ss05'", before: { features: { ss05: 0 } }, after: { features: { ss05: 1 } } },
        { text: "1", label: "'ss11'", before: { features: { ss11: 0 } }, after: { features: { ss11: 1 } } },
        { text: "3", label: "'ss13'", before: { features: { ss13: 0 } }, after: { features: { ss13: 1 } } },
        { text: "4", label: "'ss14'", before: { features: { ss14: 0 } }, after: { features: { ss14: 1 } } },
        { text: "7", label: "'ss17'", before: { features: { ss17: 0 } }, after: { features: { ss17: 1 } } }
      ]
    },
    {
      type: "comparison",
      title: "Stylistic Alternates",
      code: "font-feature-settings: 'salt';",
      before: { features: { salt: 0 } },
      after: { features: { salt: 1 } },
      examples: [{ text: "agQ", label: "'salt'" }]
    },
    {
      type: "comparison",
      title: "Case Sensitive Forms",
      code: "font-feature-settings: 'case';",
      before: { features: { case: 0 } },
      after: { features: { case: 1 } },
      examples: ["0123", "89()", "+-:<"]
    },
    {
      type: "comparison",
      title: "Capital Spacing",
      code: "font-feature-settings: 'cpsp';",
      before: { features: { cpsp: 0 }, size: "compact" },
      after: { features: { cpsp: 1 }, size: "compact" },
      examples: ["HAMBURG"]
    },
    {
      type: "comparison",
      title: "Titling Alternates",
      code: "font-feature-settings: 'titl';",
      before: { features: { titl: 0 } },
      after: { features: { titl: 1 } },
      examples: ["ÅÄÖ", "ÜJQĴ", "ŁŊҔ"]
    }
  ],
};

export default typeface;
