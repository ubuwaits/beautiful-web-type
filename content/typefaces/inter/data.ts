import { weights } from "@/content/weights";
import { ordinals } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "inter",
  name: "Inter",
  dateAdded: "2020-11-21T13:42:00+01:00",
  category: "Sans-Serif",
  styles: "Variable",
  glyphCount: 2937,
  italic: true,
  weights: weights(100, 200, 300, 400, 500, 600, 700, 800, 900),
  latestRelease: {
    version: "v4.1",
    date: "16 Nov 2024"
  },
  projectUrl: "https://rsms.me/inter/",
  gFontsUrl: "https://fonts.google.com/specimen/Inter",
  creator: {
    name: "Rasmus Andersson",
    url: "https://rsms.me/"
  },
  summary: "Inter is Rasmus Andersson’s variable sans serif for screens, with a tall x-height, clear figures, and character alternatives for interfaces and dense data.",
  description: `Rasmus Andersson began drawing Inter in 2016 while designing software. Originally called Interface, the family grew out of a familiar problem in product design. A typeface has to make a label legible in the few pixels available on a button and still look at home in a large heading.

Inter’s tall lowercase gives letters like <em>a</em> and <em>e</em> plenty of room inside the body of a line. The short ascenders and descenders leave space between rows of text. Look closely at the shoulder of the <em>n</em> and you can see how the curve thins where it meets the stem, keeping the join from getting too dark.

Some of the most useful details appear in strings of just a few characters. Contextual alternates adjust the colon in a time like <em>12:56</em>. An optional slashed zero and alternate forms of <em>I</em> and <em>l</em> make it easier to read a part number aloud.

In a dashboard, tabular figures keep a changing total aligned while the surrounding labels retain their natural spacing. The variable family spans Thin to Black, with matching italics across the range.`,
  fontFile: "/assets/fonts/inter/Inter-roman.var.woff2",
  features: [
    {
      type: "comparison",
      title: "Discretionary Ligatures",
      code: "font-feature-settings: 'dlig';",
      before: { features: { dlig: 0 } },
      after: { features: { dlig: 1 } },
      examples: ["df", "dt", "fi", "fft"]
    },
    {
      type: "comparison",
      title: "Contextual Alternates",
      code: "font-feature-settings: 'calt';",
      before: { features: { calt: 0 } },
      after: { features: { calt: 1 } },
      examples: ["12:56", { text: "(SEMI)", before: { size: "compact" }, after: { size: "compact" } }, "->", "<-", "=>", "!="]
    },
    {
      type: "figures",
      title: "Figures",
      options: { direction: "auto" },
      examples: [
        { text: "1234567890", label: "Proportional Lining (default)", options: { features: "normal" } },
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
        {
          text: "13469",
          label: "'ss01'",
          before: { features: { ss01: 0 }, size: "compact" },
          after: { features: { ss01: 1 }, size: "compact" }
        },
        { text: "0Ill", label: "'ss02'", before: { features: { ss02: 0 } }, after: { features: { ss02: 1 } } },
        { text: ",;", label: "'ss03'", before: { features: { ss03: 0 } }, after: { features: { ss03: 1 } } },
        { text: "!=", label: "'ss07'", before: { features: { ss07: 0 } }, after: { features: { ss07: 1 } } },
        { text: "ʼˮ‘‚", label: "'ss08'", before: { features: { ss08: 0 } }, after: { features: { ss08: 1 } } }
      ]
    },
    {
      type: "comparison",
      title: "Character Variants",
      code: "font-feature-settings: 'cv--';",
      examples: [
        { text: "1", label: "'cv01'", before: { features: { cv01: 0 } }, after: { features: { cv01: 1 } } },
        { text: "4", label: "'cv02'", before: { features: { cv02: 0 } }, after: { features: { cv02: 1 } } },
        { text: "u", label: "'cv06'", before: { features: { cv06: 0 } }, after: { features: { cv06: 1 } } },
        { text: "3", label: "'cv09'", before: { features: { cv09: 0 } }, after: { features: { cv09: 1 } } },
        { text: "G", label: "'cv10'", before: { features: { cv10: 0 } }, after: { features: { cv10: 1 } } },
        { text: "a", label: "'cv11'", before: { features: { cv11: 0 } }, after: { features: { cv11: 1 } } }
      ]
    },
    {
      type: "comparison",
      title: "Case Sensitive Forms",
      code: "font-feature-settings: 'case';",
      before: { features: { case: 0 } },
      after: { features: { case: 1 } },
      examples: ["-–—", "@()*", "+:<="]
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
