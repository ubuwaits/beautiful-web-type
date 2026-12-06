import { weights } from "@/content/weights";
import { ordinals, standardLigatures } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "inria-serif",
  name: "Inria Serif",
  dateAdded: "2018-12-03T16:48:18+01:00",
  category: "Serif",
  styles: 6,
  glyphCount: 597,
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
  summary: "Inria Serif is BlackFoundry’s contemporary serif for scholarly and editorial text, with three weights and cursive italics that coordinate with Inria Sans.",
  description: `Commissioned in 2017 by Inria—the French National Institute for Research in Digital Science and Technology—and designed by Grégori Vincens and Jérémie Hornus of the Parisian foundry Black[Foundry], Inria Serif is an open-source rational serif developed alongside Inria Sans. Where its sans-serif sibling takes an unapologetically contemporary humanist stance, Inria Serif adopts a more rational axis and literary voice to balance technical rigor with human warmth—avoiding both cold sci-fi clichés and stiff antiquarianism. Released under the SIL Open Font License, it anchors the serif half of a coordinated typographic suite built for research publishing, institutional branding, and editorial communication.

Built on a rational vertical stress axis, Inria Serif pairs crisp, thin straight serifs with higher stroke contrast than its sans companion, lending large settings a contemporary Didone edge. Rather than sacrificing screen readability to fragile hairlines, it maintains a generous x-height, spacious counters, and controlled stroke modulation in its text weights so letterforms hold together cleanly across digital displays and printed reports. Along the line, those grounded proportions produce a calm, even grey texture that carries dense academic prose and longer essays without visual clutter.

Shipping as a focused six-style static family—Light (300), Regular (400), and a poised, relatively restrained Bold (700), each paired with a true cursive italic—Inria Serif relies on structural clarity rather than a sprawling weight range. Its italics depart briskly from the rational upright roman, using dynamic calligraphic strokes and fluid exits to give citations and emphasis clear contrast. Like Inria Sans, it includes two versatile OpenType stylistic sets: swashed capitals (<code>ss01</code>) that bring character to headlines and drop initials, and built-in directional arrows (<code>ss02</code>) suited to buttons and web navigation.

Inria Serif excels in editorial essays, academic reports, display titles, and institutional branding—with its delicate Light cut shining at larger display scales while Regular and Bold anchor running copy and headings. Sharing identical vertical metrics, proportions, and weights with Inria Sans while preserving a distinct rational structure, the two families pair seamlessly in layouts that combine technical interface copy with longer prose—and both are available on Google Fonts as well as CTAN for LaTeX and XeLaTeX workflows. Its 597-glyph set supports 275 Latin-based languages and comes equipped with oldstyle and tabular lining figures, proportional figures, dynamic fractions, superscripts, scientific inferiors, ordinals, standard ligatures, and case-sensitive punctuation.`,
  familyFaces: [
    "Inria Sans"
  ],
  fontFile: "/assets/fonts/inria-serif/InriaSerif-Regular.woff2",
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
      examples: [{ text: "HJKL", label: "'ss01'" }]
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
