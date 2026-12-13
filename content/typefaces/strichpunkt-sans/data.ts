import { weights } from "@/content/weights";
import { ordinals } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "strichpunkt-sans",
  name: "Strichpunkt Sans",
  dateAdded: "2026-10-31T21:06:28+01:00",
  category: "Sans-Serif",
  styles: "Variable",
  glyphCount: 545,
  weights: weights(400, 500, 600, 700, 800, 900),
  latestRelease: { version: "v1.0", date: "27 Mar 2026" },
  projectUrl: "https://github.com/strichpunkt-design/Strichpunkt_Sans",
  gFontsUrl: "https://fonts.google.com/specimen/Strichpunkt+Sans",
  creator: { name: "René Bieder", url: "https://www.renebieder.com" },
  summary: "Strichpunkt Sans is René Bieder’s corporate sans serif, with balanced proportions and variable weight for branding, interfaces, exhibition graphics, and print.",
  description: `René Bieder drew Strichpunkt Sans for the German design agency Strichpunkt. The most distinctive part of the family is its width range. The same lettering that fits comfortably in a paragraph can extend across the full width of a sign.

At its normal width, the face has a tall lowercase and fairly even strokes. The leg of the capital <em>R</em> turns down almost vertically, and a short diagonal cuts across the zero. The open ends of the <em>c</em> and <em>e</em> leave clear gaps on the right side of each letter.

The width axis starts at 100 and extends to 200. Increasing it changes the proportions of the letters themselves, widening the bowls and lengthening the crossbars. Weight can be adjusted separately from Regular to Black. Contextual alternates turn combinations of hyphens and angle brackets into arrows.

The two controls are particularly useful in an exhibition identity. A short gallery name can stretch across an entrance, directions can sit alongside arrows at a more moderate width, and wall texts can return to the regular proportions for reading up close.`,
  fontFile: "/assets/fonts/strichpunkt-sans/StrichpunktSans.woff2",
  features: [
    { type: "axis", title: "Width", axis: "wdth", text: "Shape", values: [100, 150, 200] },
    {
      type: "comparison",
      title: "Contextual Arrows",
      code: "font-feature-settings: 'calt';",
      before: { features: { calt: 0 } },
      after: { features: { calt: 1 } },
      examples: ["->", "<-", "—>"]
    },
    {
      type: "comparison",
      title: "Discretionary Ligatures",
      code: "font-feature-settings: 'dlig';",
      before: { features: { dlig: 0 } },
      after: { features: { dlig: 1 } },
      examples: ["ff", "fi", "fl", "fj"]
    },
    {
      type: "figures",
      title: "Figures",
      options: { direction: "auto" },
      examples: [
        { text: "1234567890", label: "Lining (default)", options: { features: "normal" } },
        { text: "1/2 3/4", label: "Fractions: 'frac'", options: { features: { frac: 1 } } },
        { text: "123", reference: "H", label: "Numerators: 'numr'", options: { features: { numr: 1 } } },
        { text: "123", reference: "H", label: "Denominators: 'dnom'", options: { features: { dnom: 1 } } },
        { text: "123", reference: "H", label: "Subscripts: 'subs'", options: { features: { subs: 1 } } },
        { text: "123", reference: "H", label: "Scientific Inferiors: 'sinf'", options: { features: { sinf: 1 } } },
        { text: "123", reference: "H", label: "Superscripts: 'sups'", options: { features: { sups: 1 } } }
      ]
    },
    ordinals(["1a", "2o"]),
    {
      type: "comparison",
      title: "Case Sensitive Forms",
      code: "font-feature-settings: 'case';",
      before: { features: { case: 0 } },
      after: { features: { case: 1 } },
      examples: ["(A)", "[H]", "¿¡@"]
    }
  ]
};

export default typeface;
