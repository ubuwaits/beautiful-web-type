import { weights } from "@/content/weights";
import { ordinals, standardLigatures } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "work-sans",
  name: "Work Sans",
  dateAdded: "2018-11-26T17:29:25+01:00",
  category: "Sans-Serif",
  styles: "Variable",
  glyphCount: 1349,
  italic: true,
  smallcap: true,
  weights: weights(
    100,
    { weight: 200, name: "ExtraLight" },
    300,
    400,
    500,
    { weight: 600, name: "SemiBold" },
    700,
    { weight: 800, name: "ExtraBold" },
    900
  ),
  latestRelease: {
    version: "v2.012",
    date: "20 Oct 2021"
  },
  projectUrl: "https://github.com/weiweihuanghuang/Work-Sans",
  gFontsUrl: "https://fonts.google.com/specimen/Work+Sans",
  creator: {
    name: "Wei Huang",
    url: "https://twitter.com/w__h_"
  },
  summary: "Work Sans is Wei Huang’s variable sans serif inspired by early industrial grotesques, balancing irregular details with clear text forms for screens and print.",
  description: `Wei Huang drew Work Sans for Google Fonts, taking cues from the early grotesques used in nineteenth-century commercial printing. The middle weights are designed for reading on screen. The lightest and heaviest styles give more prominence to the irregular details of the older types.

Look at the lowercase <em>g</em>. Its ear points up at an angle above a small, rounded bowl, while the much wider bottom loop has a nearly flat base. The tail of the capital <em>Q</em> takes an equally unexpected turn, dropping below the bowl before curling up at the end.

The variable family spans nine named weights from Thin to Black, with matching italics. At the heavier end, the joins narrow sharply and the openings in the lowercase become small pockets of white. Stylistic sets offer alternate drawings of the <em>g</em> and the capitals <em>R</em> and <em>G</em>.

Work Sans is a good fit for a publication that moves between short, bold headlines and longer passages of text. In a report, the choice of oldstyle, lining, and tabular figures is especially useful when the same numbers appear in prose, charts, and tables.`,
  fontFile: "/assets/fonts/work-sans/WorkSans-Variable.woff2",
  features: [
    standardLigatures(["ff", "fi", "fl", "ffi", "ffl"], { contextual: true }),
    {
      type: "comparison",
      title: "Discretionary Ligatures",
      code: "font-feature-settings: 'dlig';",
      before: { features: { dlig: 0 } },
      after: { features: { dlig: 1 } },
      examples: ["ct", "st", "Th", "ch"]
    },
    {
      type: "comparison",
      title: "Contextual Alternates",
      code: "font-feature-settings: 'calt';",
      before: { features: { calt: 0 } },
      after: { features: { calt: 1 } },
      examples: ["Qj"]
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
        { text: "g", label: "'ss01'", before: { features: { ss01: 0 } }, after: { features: { ss01: 1 } } },
        { text: "ffl", label: "'ss02'", before: { features: { ss02: 0 } }, after: { features: { ss02: 1 } } },
        { text: "R", label: "'ss03'", before: { features: { ss03: 0 } }, after: { features: { ss03: 1 } } },
        { text: "G", label: "'ss04'", before: { features: { ss04: 0 } }, after: { features: { ss04: 1 } } },
        { text: "Ĳ", label: "'ss05'", before: { features: { ss05: 0 } }, after: { features: { ss05: 1 } } },
        { text: "a", label: "'ss06'", before: { features: { ss06: 0 } }, after: { features: { ss06: 1 } } }
      ]
    },
    {
      type: "comparison",
      title: "Stylistic Alternates",
      code: "font-feature-settings: 'salt';",
      before: { features: { salt: 0 } },
      after: { features: { salt: 1 } },
      examples: [{ text: "ffl", label: "'salt'" }]
    },
    {
      type: "comparison",
      title: "Case Sensitive Forms",
      code: "font-feature-settings: 'case';",
      before: { features: { case: 0 } },
      after: { features: { case: 1 } },
      examples: ["-–—", "[]{|", "(A)"]
    },
    {
      type: "comparison",
      title: "Swashes",
      code: "font-feature-settings: 'swsh';",
      before: { features: { swsh: 0 } },
      after: { features: { swsh: 1 } },
      examples: ["RAE", "FLM", "NST", "Wnr"]
    },
    {
      type: "comparison",
      title: "Contextual Swashes",
      code: "font-feature-settings: 'cswh';",
      before: { features: { cswh: 0 } },
      after: { features: { cswh: 1 } },
      examples: ["STW", "nrty", "RAE", "FLM"]
    },
    {
      type: "comparison",
      title: "Titling Alternates",
      code: "font-feature-settings: 'titl';",
      before: { features: { titl: 0 } },
      after: { features: { titl: 1 } },
      examples: ["ÄÖÜ"]
    },
    {
      type: "comparison",
      title: "Annotation Forms",
      code: "font-feature-settings: 'nalt';",
      before: { features: { nalt: 0 } },
      after: { features: { nalt: 1 } },
      examples: ["123", "456", "789"]
    }
  ],
};

export default typeface;
