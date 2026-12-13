import { weights } from "@/content/weights";
import { ordinals, standardLigatures } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "playfair",
  name: "Playfair",
  dateAdded: "2018-10-15",
  updatedAt: "2026-11-21",
  category: "Display",
  styles: "Variable",
  glyphCount: 2304,
  italic: true,
  smallcap: true,
  weights: weights({ weight: 360, name: "Semi Light" }, 400, 500, 600, 700, 800, 900),
  latestRelease: {
    version: "v2.203",
    date: "12 Nov 2024"
  },
  projectUrl: "https://github.com/clauseggers/Playfair",
  gFontsUrl: "https://fonts.google.com/specimen/Playfair",
  creator: {
    name: "Claus Eggers Sørensen",
    url: "https://forthehearts.net/"
  },
  summary: "Playfair is a transitional serif with variable weight, width, and optical size for body text and display typography.",
  description: `Claus Eggers Sørensen first published Playfair Display in 2011. In 2023 he released Playfair, extending the design to the smaller sizes used for paragraphs and captions. The family draws on the sharp contrast and upright stress of late eighteenth-century European printing types.

The difference between the text and display drawings is easiest to see in the serifs. At small sizes, the foot of the <em>R</em> is thick and blunt, and the crossbar of the <em>f</em> has considerable weight. In the display drawing, both taper to fine strokes against much darker verticals.

Playfair’s optical-size axis extends from 5 to 1200. Weight and width vary independently in both roman and italic, so a designer can make a title narrower while keeping the fine detail of the larger optical sizes. The default oldstyle figures have ascenders and descenders of their own.

On a book jacket, the looped ampersand and curling tail of the <em>Q</em> can be prominent parts of the lettering. Inside the book, the sturdier text settings let chapter openings, running heads, and page numbers share the same design.`,
  glyphSource: "/assets/fonts/playfair/PlayfairRomanVF.woff2",
  fontFile: "/assets/fonts/playfair/glyphs-regular.woff2",
  features: [
    standardLigatures(["ff", "ffi", "fi", "fl", "ffl"], { contextual: true }),
    {
      type: "comparison",
      title: "Discretionary Ligatures",
      code: "font-feature-settings: 'dlig';",
      before: { features: { dlig: 0 } },
      after: { features: { dlig: 1 } },
      examples: ["ct", "st", "sp"]
    },
    {
      type: "comparison",
      title: "Contextual Alternates",
      code: "font-feature-settings: 'calt';",
      before: { features: { calt: 0 } },
      after: { features: { calt: 1 } },
      examples: ["->", "<-", "12:34", "-^", "-~", "/^"]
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
        { text: "1/2 3/4", label: "Stacked Fractions: 'afrc'", options: { features: { afrc: 1 } } },
        { text: "0", label: "Slashed Zero: 'zero'", options: { features: { zero: 1 } } },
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
      before: { italic: true },
      after: { italic: true },
      examples: [
        { text: "p", label: "'ss01' · Italic", before: { features: { ss01: 0 } }, after: { features: { ss01: 1 } } },
        { text: "E", label: "'ss02' · Italic", before: { features: { ss02: 0 } }, after: { features: { ss02: 1 } } },
        { text: "Ti", label: "'ss07' · Italic", before: { features: { ss07: 0 } }, after: { features: { ss07: 1 } } },
        { text: "Th", label: "'ss08' · Italic", before: { features: { ss08: 0 } }, after: { features: { ss08: 1 } } },
        { text: "Zz", label: "'ss12' · Italic", before: { features: { ss12: 0 } }, after: { features: { ss12: 1 } } },
        { text: "Xx", label: "'ss13' · Italic", before: { features: { ss13: 0 } }, after: { features: { ss13: 1 } } }
      ]
    },
    {
      type: "comparison",
      title: "Character Variants",
      code: "font-feature-settings: 'cv--';",
      before: { features: { cv01: 0 } },
      after: { features: { cv01: 1 } },
      examples: [{ text: "fj", label: "'cv01'" }]
    },
    {
      type: "comparison",
      title: "Case Sensitive Forms",
      code: "font-feature-settings: 'case';",
      before: { features: { case: 0 } },
      after: { features: { case: 1 } },
      examples: ["0123", "89&!", "%()-"]
    },
    {
      type: "comparison",
      title: "Capital Spacing",
      code: "font-feature-settings: 'cpsp';",
      before: { features: { cpsp: 0 }, size: "compact" },
      after: { features: { cpsp: 1 }, size: "compact" },
      examples: ["HAMBURG"]
    }
  ],
};

export default typeface;
