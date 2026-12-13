import { weights } from "@/content/weights";
import { standardLigatures } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "zalando-sans",
  name: "Zalando Sans",
  dateAdded: "2026-10-31T21:40:37+01:00",
  category: "Sans-Serif",
  styles: "Variable",
  glyphCount: 606,
  italic: true,
  weights: weights(200, 300, 400, 500, 600, 700, 800, 900),
  latestRelease: { version: "v1.800", date: "3 Mar 2026" },
  projectUrl: "https://github.com/zalando/sans",
  gFontsUrl: "https://fonts.google.com/specimen/Zalando+Sans",
  creator: { name: "Jakob Ekelund · KH Type", url: "https://khtype.com" },
  summary: "Zalando Sans is KH Type’s variable neo-grotesque for digital retail, with weight and width axes for product interfaces, compact data, and expressive headings.",
  description: `Jakob Ekelund of KH Type drew Zalando Sans for the fashion retailer Zalando. The family has to accommodate two very different kinds of text on the same page. A campaign headline might contain just two words, while a product listing needs space for a brand, description, sizes, and several prices.

The lowercase has broad bowls and open curves, with a flat foot on the <em>y</em> and a rounded, open tail on the single-storey <em>g</em>. The capital <em>Q</em> has a thick diagonal tail that extends just beyond the bowl. At the heaviest weights, that stroke joins the curve to form a sharp corner.

Weight, width, and slant vary independently. Narrower proportions leave more room for product names in a grid, while the wider settings let a short title fill a banner. The slant can be adjusted gradually from upright to ten degrees.

Several OpenType options reflect the original commission. One stylistic set strikes through numbers for displaying a previous price. Another raises arrows to cap height for use beside uppercase labels. Tabular figures keep prices aligned when customers compare items side by side.`,
  fontFile: "/assets/fonts/zalando-sans/ZalandoSans.woff2",
  features: [
    { type: "axis", title: "Width", axis: "wdth", text: "Shape", values: [75, 100, 125] },
    { type: "axis", title: "Slant", axis: "slnt", text: "Motion", values: [0, -5, -10] },
    standardLigatures(["fi", "fl"]),
    {
      type: "figures",
      title: "Figures",
      examples: [
        { text: "1234567890", label: "Proportional Lining (default)", options: { features: "normal" } },
        { text: "1234567890", label: "Tabular Lining: 'tnum'", options: { features: { tnum: 1 } } },
        { text: "1/2 3/4", label: "Fractions: 'frac'", options: { features: { frac: 1 } } },
        { text: "123", reference: "H", label: "Numerators: 'numr'", options: { features: { numr: 1 } } },
        { text: "123", reference: "H", label: "Denominators: 'dnom'", options: { features: { dnom: 1 } } },
        { text: "123", reference: "H", label: "Subscripts: 'subs'", options: { features: { subs: 1 } } },
        { text: "123", reference: "H", label: "Scientific Inferiors: 'sinf'", options: { features: { sinf: 1 } } },
        { text: "123", reference: "H", label: "Superscripts: 'sups'", options: { features: { sups: 1 } } }
      ]
    },
    {
      type: "comparison",
      title: "Stylistic Sets",
      code: "font-feature-settings: 'ss--';",
      examples: [
        { text: "“”", label: "'ss01' · Editorial Quotation Marks", after: { features: { ss01: 1 } } },
        { text: "123.45", label: "'ss02' · Strikethrough Numbers", after: { features: { ss02: 1 } } },
        { text: "←→", label: "'ss03' · Cap-height Arrows", after: { features: { ss03: 1 } } }
      ]
    },
    {
      type: "comparison",
      title: "Case Sensitive Forms",
      code: "font-feature-settings: 'case';",
      before: { features: { case: 0 } },
      after: { features: { case: 1 } },
      examples: ["(H)", "¿¡", "«A»"]
    }
  ]
};

export default typeface;
