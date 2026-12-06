import { weights } from "@/content/weights";
import { ordinals, standardLigatures } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "inria-sans",
  name: "Inria Sans",
  dateAdded: "2018-12-03T16:48:18+01:00",
  category: "Sans-Serif",
  styles: 6,
  glyphCount: 591,
  italic: true,
  weights: weights(300, 400, 700),
  latestRelease: {
    version: "v1.200",
    date: "11 Jan 2018"
  },
  projectUrl: "https://github.com/BlackFoundry/InriaFonts",
  creator: {
    name: "BlackFoundry",
    url: "https://black-foundry.com/work/inria/"
  },
  summary: "Inria Sans is BlackFoundry’s humanist sans serif for scientific communication, with three weights and cursive italics that coordinate with Inria Serif.",
  description: `Commissioned in 2017 by Inria—the French National Institute for Research in Digital Science and Technology—and designed by Grégori Vincens and Jérémie Hornus of the Parisian foundry Black[Foundry], Inria Sans is an open-source humanist sans-serif built for scientific and institutional communication. Developed alongside Inria Serif as a coordinated typographic suite, it addresses the challenge of conveying mathematical and computational rigor without falling back on cold, sci-fi clichés. Released under the SIL Open Font License, it brings an approachable yet authoritative voice to research publishing, digital interfaces, and public outreach.

Anatomically, Inria Sans pairs a contemporary humanist skeleton with slightly squarish, subtly condensed proportions that conserve horizontal space on screen and page. An ample x-height and open interior counters preserve clarity at small sizes, while crisp angled terminals and springy shoulders on letters like <em>m</em>, <em>n</em>, and <em>r</em> keep its upright frame from feeling mechanical. Across continuous prose and dense alphanumeric strings, that balance of structure and warmth produces an even, legible texture across both monitors and printed reports.

Rather than stretching across a wide variable range, Inria Sans ships as a focused six-style static family spanning Light (300), Regular (400), and a poised, relatively restrained Bold (700), each paired with a true cursive italic. Those italics introduce lively calligraphic movement and fluid exits that contrast clearly against the upright roman without slipping into historical ornament. OpenType stylistic sets add useful versatility, providing swashed capitals (<code>ss01</code>) for expressive headings and initials alongside built-in directional arrows (<code>ss02</code>) suited to buttons and web navigation.

Inria Sans excels in scientific reports, institutional branding, editorial body copy, and mobile or UI layouts where compact widths help fit more text cleanly into tight measures. Engineered with matching proportions and weights, it pairs effortlessly with the higher-contrast Inria Serif for editorial contrast and document hierarchies—and is available on both Google Fonts and CTAN for LaTeX workflows. Its 591-glyph set supports over 270 Latin-based languages and comes equipped with oldstyle and tabular lining figures, dynamic fractions, superiors and inferiors, standard ligatures, and case-sensitive punctuation.`,
  familyFaces: [
    "Inria Serif"
  ],
  fontFile: "/assets/fonts/inria-sans/InriaSans-Regular.woff2",
  features: [
    standardLigatures(["ff", "ffi", "ffl", "fi", "fl"], { contextual: true }),
    {
      type: "figures",
      title: "Figures",
      options: { direction: "auto" },
      examples: [
        { text: "1234567890", label: "Proportional Lining (default)", options: { features: "normal" } },
        { text: "1234567890", label: "Tabular Lining: 'lnum', 'tnum'", options: { features: { lnum: 1, tnum: 1 } } },
        { text: "1234567890", label: "Proportional Oldstyle: 'onum'", options: { features: { onum: 1 } } },
        { text: "1/2 3/4", label: "Fractions: 'frac'", options: { features: { frac: 1 } } },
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
      before: { features: { ss01: 0 } },
      after: { features: { ss01: 1 } },
      examples: [{ text: "ABDE", label: "'ss01'" }]
    },
    {
      type: "comparison",
      title: "Case Sensitive Forms",
      code: "font-feature-settings: 'case';",
      before: { features: { case: 0 } },
      after: { features: { case: 1 } },
      examples: ["-–—", "[]{|", "(A)"]
    }
  ],
};

export default typeface;
