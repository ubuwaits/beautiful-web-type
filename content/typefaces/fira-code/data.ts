import { weights } from "@/content/weights";
import { ordinals } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "fira-code",
  name: "Fira Code",
  dateAdded: "2019-01-21T15:53:30+01:00",
  category: "Monospaced",
  styles: "Variable",
  glyphCount: 2030,
  weights: weights(300, 400, 500, 700),
  latestRelease: {
    version: "v6.2",
    date: "6 Dec 2021"
  },
  projectUrl: "https://github.com/tonsky/FiraCode",
  creator: {
    name: "Nikita Prokopov",
    url: "https://twitter.com/nikitonsky"
  },
  summary: "Fira Code is a monospaced programming font by Nikita Prokopov, with contextual code ligatures, variable weight, and stylistic alternatives for code editors.",
  description: `Created in 2014 by Russian developer Nikita Prokopov, Fira Code is an open-source monospaced typeface built directly out of the demands of software engineering. Extending Mozilla’s Fira Mono—drawn by Erik Spiekermann and Ralph du Carrois for Firefox OS—the project tackles a practical flaw in source code typography. Programming languages combine multiple characters to represent single logical operations like arrows, comparisons, and strict equality, yet standard fixed-width fonts leave those sequences visually fragmented.

Beneath its code-focused additions lies a warm, humanist monospaced skeleton that handles fixed-width proportions gracefully. Well-balanced optical adjustments keep narrow letters like <em>i</em> and <em>l</em> from floating in wide gaps while keeping wide forms like <em>m</em> and <em>w</em> open and uncrowded. Targeted refinements support close technical reading: zero carries a clear interior dot or slash to separate it from capital <em>O</em>, lowercase <em>l</em> curves away from <em>1</em> and capital <em>I</em>, and brackets, parentheses, and colons are enlarged and optically centered for small point sizes.

Its defining feature is an extensive library of programming ligatures powered by OpenType contextual alternates (<code>calt</code>). Multi-character operators such as <code>!=</code> and <code>===</code>, along with multi-glyph arrows and comparison brackets, merge into unified symbols without altering the underlying plain text, keeping code fully copyable and compilable. Spanning a continuous variable weight axis from Light to Bold, the upright-only family also includes stylistic sets for tailoring alternate zeroes, ampersands, and specific letterforms to personal preference.

Fira Code excels in code editors, command-line interfaces, technical documentation, published code examples, and data tables where strict column alignment and fast scanning are essential. In developer documentation and interfaces, it pairs naturally with Fira Sans to keep prose and code visually cohesive. Released under the SIL Open Font License, it rounds out its toolkit with box-drawing characters, Powerline symbols, and refined punctuation tuned for modern terminal environments.`,
  fontFile: "/assets/fonts/fira-code/glyphs-regular.woff2",
  glyphSource: "/assets/fonts/fira-code/FiraCode-VF.woff2",
  features: [
    {
      type: "comparison",
      title: "Contextual Alternates",
      code: "font-feature-settings: 'calt';",
      before: { features: { calt: 0 } },
      after: { features: { calt: 1 } },
      examples: ["->", "<-", "=>", "!=", "==", { text: "12:34", before: { size: "compact" }, after: { size: "compact" } }]
    },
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
    ordinals(["3a", "4o", "No."]),
    {
      type: "comparison",
      title: "Stylistic Sets",
      code: "font-feature-settings: 'ss--';",
      examples: [
        { text: "r", label: "'ss01'", before: { features: { ss01: 0 } }, after: { features: { ss01: 1 } } },
        { text: "<=", label: "'ss02'", before: { features: { ss02: 0 } }, after: { features: { ss02: 1 } } },
        { text: "&&", label: "'ss03'", before: { features: { ss03: 0 } }, after: { features: { ss03: 1 } } },
        { text: "$", label: "'ss04'", before: { features: { ss04: 0 } }, after: { features: { ss04: 1 } } },
        { text: "@", label: "'ss05'", before: { features: { ss05: 0 } }, after: { features: { ss05: 1 } } },
        { text: "\\\\", label: "'ss06'", before: { features: { ss06: 0 } }, after: { features: { ss06: 1 } } },
        { text: "!=", label: "'ss08'", before: { features: { ss08: 0 } }, after: { features: { ss08: 1 } } },
        { text: "fi", label: "'ss10'", before: { features: { ss10: 0 } }, after: { features: { ss10: 1 } } }
      ]
    },
    {
      type: "comparison",
      title: "Character Variants",
      code: "font-feature-settings: 'cv--';",
      examples: [
        { text: "a", label: "'cv01'", before: { features: { cv01: 0 } }, after: { features: { cv01: 1 } } },
        { text: "g", label: "'cv02'", before: { features: { cv02: 0 } }, after: { features: { cv02: 1 } } },
        { text: "i", label: "'cv03'", before: { features: { cv03: 0 } }, after: { features: { cv03: 1 } } },
        { text: "l", label: "'cv07'", before: { features: { cv07: 0 } }, after: { features: { cv07: 1 } } },
        { text: "0", label: "'cv11'", before: { features: { cv11: 0 } }, after: { features: { cv11: 1 } } },
        { text: "3", label: "'cv14'", before: { features: { cv14: 0 } }, after: { features: { cv14: 1 } } },
        { text: ">=", label: "'cv23'", before: { features: { cv23: 0 } }, after: { features: { cv23: 1 } } }
      ]
    },
    {
      type: "comparison",
      title: "Case Sensitive Forms",
      code: "font-feature-settings: 'case';",
      before: { features: { case: 0 } },
      after: { features: { case: 1 } },
      examples: ["()-[", "]`{}"]
    }
  ],
};

export default typeface;
