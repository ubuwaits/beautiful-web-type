import { weights } from "@/content/weights";
import { ordinals, standardLigatures } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "alegreya-sans",
  name: "Alegreya Sans",
  dateAdded: "2018-10-15",
  category: "Sans-Serif",
  styles: 14,
  glyphCount: 2136,
  italic: true,
  smallcap: true,
  weights: weights(100, 300, 400, 500, 700, { weight: 800, name: "Extra-Bold" }, 900),
  latestRelease: {
    version: "v2.008",
    date: "13 Mar 2018"
  },
  projectUrl: "https://github.com/huertatipografica/Alegreya-Sans",
  gFontsUrl: "https://fonts.google.com/specimen/Alegreya+Sans",
  creator: {
    name: "Huerta Tipográfica",
    url: "https://huertatipografica.com/en"
  },
  summary: "Alegreya Sans brings calligraphic rhythm to a humanist sans serif, with true italics and small capitals for editorial text, captions, and headings.",
  description: `Designed by Argentine type designer Juan Pablo del Peral for Huerta Tipográfica, Alegreya Sans is the unserifed counterpart to his acclaimed serif family, Alegreya, which won recognition at ATypI’s Letter.2 competition. Rather than following the cool, detached template of twentieth-century grotesques, del Peral built the family specifically for literature, translating the warmth and cadence of book typography into a sans-serif.

  Rooted in broad-nib calligraphy, its letterforms favor organic asymmetry over strict geometry. Subtle stroke modulation, softly tapered terminals, and generous, open counters give the typeface an airy, inviting color on the page. Where a geometric sans sets a uniform, mechanical pace, Alegreya Sans creates a varied horizontal rhythm built to keep readers moving comfortably across long stretches of text.

  What truly separates Alegreya Sans from most open-source sans-serifs is its true cursive italic. Instead of slanting the roman letters into a mechanical oblique, del Peral drew a steeper, lively script with calligraphic joins that provides genuine contrast for emphasis and dialogue. That hand-drawn energy holds up across the full weight spectrum, moving naturally from a crisp Thin to an expressive, punchy Black.

  The family shines in long-form digital reading, literary journals, and content-heavy interfaces that want sans-serif clarity without feeling clinical. Its regular and medium weights handle extended body copy with ease, the heavier weights carry enough character for display headlines, and it pairs seamlessly with its serif sibling, Alegreya. Rounded out with proportional figures, broad linguistic coverage, and a dedicated small-caps family, it brings the full toolkit of traditional book typography to an open-source release.`,
  familyFaces: [
    "Alegreya"
  ],
  fontFile: "/assets/fonts/alegreya-sans/AlegreyaSans-Regular.woff2",
  features: [
    standardLigatures(["ff", "ffi", "ffj", "ffl", "fi"], { contextual: true }),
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
        { text: "123", label: "Numerators: 'numr'", reference: "H", options: { features: { numr: 1 } } },
        { text: "123", label: "Denominators: 'dnom'", reference: "H", options: { features: { dnom: 1 } } },
        { text: "123", label: "Subscripts: 'subs'", reference: "H", options: { features: { subs: 1 } } },
        { text: "123", label: "Scientific Inferiors: 'sinf'", reference: "H", options: { features: { sinf: 1 } } },
        { text: "123", label: "Superscripts: 'sups'", reference: "H", options: { features: { sups: 1 } } }
      ]
    },
    ordinals(["1st", "3a"]),
    {
      type: "comparison",
      title: "Stylistic Sets",
      code: "font-feature-settings: 'ss--';",
      examples: [
        { text: "XVLIII", label: "'ss01'", before: { features: { ss01: 0 } }, after: { features: { ss01: 1 } } },
        { text: "agil", label: "'ss02'", before: { features: { ss02: 0 } }, after: { features: { ss02: 1 } } },
        { text: "ht", label: "'ss03'", before: { features: { ss03: 0 } }, after: { features: { ss03: 1 } } }
      ]
    },
    {
      type: "comparison",
      title: "Case Sensitive Forms",
      code: "font-feature-settings: 'case';",
      before: { features: { case: 0 } },
      after: { features: { case: 1 } },
      examples: ["0123", "89()", "-/@["]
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
