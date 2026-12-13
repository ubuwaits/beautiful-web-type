import { weights } from "@/content/weights";
import { ordinals } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "source-code-pro",
  name: "Source Code Pro",
  dateAdded: "2018-12-18T14:48:34+01:00",
  category: "Monospaced",
  styles: "Variable",
  glyphCount: 1568,
  italic: true,
  weights: weights(
    { weight: 200, name: "ExtraLight" },
    300,
    400,
    500,
    { weight: 600, name: "SemiBold" },
    700,
    900
  ),
  latestRelease: {
    version: "v1.026",
    date: "12 Apr 2023"
  },
  projectUrl: "https://github.com/adobe-fonts/source-code-pro",
  gFontsUrl: "https://fonts.google.com/specimen/Source+Code+Pro",
  creator: {
    name: "Paul D. Hunt",
    url: "https://github.com/pauldhunt"
  },
  summary: "Source Code Pro is Paul D. Hunt’s monospaced companion to Source Sans Pro, with clear punctuation, variable weight, and true italics for code and technical text.",
  description: `Paul D. Hunt adapted Source Sans Pro for code editors at Adobe, releasing Source Code Pro in 2012. The challenge was to give every character the same width while keeping the open shapes of the original sans.

Compare the lowercase <em>i</em> and <em>m</em>. The <em>i</em> gains a horizontal stroke to the left of its stem, while the two shoulders of the <em>m</em> fit into the space of a single character. Similar adjustments give punctuation enough presence to stand out among letters and numbers.

A dot marks the center of the zero. The capital <em>I</em> has bars at both ends, the numeral <em>1</em> has an angled top, and the lowercase <em>l</em> curves to the right at its foot. A slashed zero and alternate forms of <em>a</em> and <em>g</em> are available through OpenType.

The variable roman and italic run from ExtraLight to Black. In a code sample, italic comments and heavier keywords stay on the same grid as the surrounding text. That also makes Source Code Pro useful for command output, where a single extra space can change how a column reads.`,
  familyFaces: [
    "Source Sans Pro",
    "Source Serif Pro"
  ],
  fontFile: "/assets/fonts/source-code-pro/glyphs-regular.woff2",
  glyphSource: "/assets/fonts/source-code-pro/SourceCodeVF-Upright.ttf.woff2",
  features: [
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
    ordinals(["1st", "3a"]),
    {
      type: "comparison",
      title: "Stylistic Sets",
      code: "font-feature-settings: 'ss--';",
      examples: [
        { text: "->", label: "'ss01'", before: { features: { ss01: 0 } }, after: { features: { ss01: 1 } } },
        { text: "a", label: "'ss02'", before: { features: { ss02: 0 } }, after: { features: { ss02: 1 } } },
        { text: "g", label: "'ss03'", before: { features: { ss03: 0 } }, after: { features: { ss03: 1 } } },
        { text: "l·l", label: "'ss04'", before: { features: { ss04: 0 } }, after: { features: { ss04: 1 } } },
        { text: "Ŋφ", label: "'ss05'", before: { features: { ss05: 0 } }, after: { features: { ss05: 1 } } },
        { text: "$", label: "'ss06'", before: { features: { ss06: 0 } }, after: { features: { ss06: 1 } } },
        { text: "1", label: "'ss07'", before: { features: { ss07: 0 } }, after: { features: { ss07: 1 } } }
      ]
    },
    {
      type: "comparison",
      title: "Character Variants",
      code: "font-feature-settings: 'cv--';",
      examples: [
        { text: "0", label: "'cv12'", before: { features: { cv12: 0 } }, after: { features: { cv12: 1 } } },
        { text: "*", label: "'cv15'", before: { features: { cv15: 0 } }, after: { features: { cv15: 1 } } }
      ]
    },
    {
      type: "comparison",
      title: "Stylistic Alternates",
      code: "font-feature-settings: 'salt';",
      before: { features: { salt: 0 } },
      after: { features: { salt: 1 } },
      examples: [{ text: "agil", label: "'salt'" }]
    },
    {
      type: "comparison",
      title: "Case Sensitive Forms",
      code: "font-feature-settings: 'case';",
      before: { features: { case: 0 } },
      after: { features: { case: 1 } },
      examples: ["0123", "89@·"]
    }
  ],
};

export default typeface;
