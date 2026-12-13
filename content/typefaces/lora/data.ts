import { weights } from "@/content/weights";
import { ordinals, standardLigatures } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "lora",
  name: "Lora",
  dateAdded: "2018-10-15",
  category: "Serif",
  styles: "Variable",
  glyphCount: 892,
  italic: true,
  weights: weights(400, 500, 600, 700),
  latestRelease: {
    version: "v.3021",
    date: "22 Oct 2025"
  },
  projectUrl: "https://github.com/cyrealtype/Lora-Cyrillic",
  gFontsUrl: "https://fonts.google.com/specimen/Lora",
  creator: {
    name: "Cyreal",
    url: "http://www.cyreal.org"
  },
  summary: "Lora is Cyreal’s calligraphic serif, combining brushed curves, firm serifs, and lively italics for articles, reflective prose, and long-form web reading.",
  description: `Olga Karpushina drew Lora at Cyreal, developing the family with Alexei Vanyashin. The serif owes much of its character to the movement of a brush, particularly in the way the lowercase strokes change direction and thickness.

Follow the curve of the <em>c</em> from its rounded tip through the broad left side to the fine upturned stroke at the bottom. The same movement appears in the shoulder of the <em>r</em> and the hook of the <em>f</em>. The flat feet of the vertical stems give a line of these letters a steady baseline.

The italic makes the brushwork more apparent. Loops and long exit strokes change the shapes of whole words, giving emphasis a clear presence in a paragraph. Both roman and italic are available as variable fonts from Regular to Bold, with support for Latin and Cyrillic.

Lora works particularly well in essays, interviews, and fiction, where readers spend time with the italic as well as the roman. A passage of quoted correspondence, for example, can sit in italic at the same size and weight as the surrounding prose.`,
  fontFile: "/assets/fonts/lora/Lora-VF.woff2",
  features: [
    standardLigatures(["fi", "fl"], { contextual: true }),
    {
      type: "comparison",
      title: "Contextual Alternates",
      code: "font-feature-settings: 'calt';",
      before: { features: { calt: 0 } },
      after: { features: { calt: 1 } },
      examples: ["12:34"]
    },
    {
      type: "figures",
      title: "Figures",
      options: { direction: "auto" },
      examples: [
        { text: "1234567890", label: "Proportional Lining (default)", options: { features: "normal" } },
        { text: "1/2 3/4", label: "Fractions: 'frac'", options: { features: { frac: 1 } } },
        { text: "123", label: "Superscripts: 'sups'", reference: "H", options: { features: { sups: 1 } } }
      ]
    },
    ordinals(["3a", "4o", "No."]),
    {
      type: "comparison",
      title: "Case Sensitive Forms",
      code: "font-feature-settings: 'case';",
      before: { features: { case: 0 } },
      after: { features: { case: 1 } },
      examples: [":"]
    }
  ],
};

export default typeface;
