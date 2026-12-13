import { weights } from "@/content/weights";
import { standardLigatures } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "mioya",
  name: "Mioya",
  dateAdded: "2026-11-02T22:37:53+01:00",
  category: "Display",
  styles: "Variable",
  glyphCount: 451,
  weights: weights(
    { weight: 100, name: "Light" },
    { weight: 340, name: "Regular" },
    700,
    { weight: 1000, name: "Black" }
  ),
  latestRelease: { version: "v1.000", date: "23 May 2026" },
  projectUrl: "https://dotcolon.net/fonts/mioya/",
  creator: { name: "Sora Sagano", url: "https://dotcolon.net/" },
  summary: "Mioya is Sora Sagano’s display serif, balancing rounded contours with sharp wedge serifs across four named weights and a variable font for editorial headings.",
  description: `Japanese type designer Sora Sagano brought ideas from two of his earlier serifs, Medio and Seshat, together in Mioya. Published through his foundry dot colon, the family extends those single-weight designs into a variable display face.

The lowercase has broad, rounded bowls and short, pointed serifs. The way the upper bowl of the <em>g</em> meets its ear is especially characteristic. A sharp point projects from the curve, echoing the small wedges at the tops of the stems. The capital <em>Q</em> ends in a much heavier diagonal stroke.

Mioya’s four named weights are Light, Regular, Bold, and Black. As the weight increases, the curved strokes swell and the white spaces inside the letters shrink. The change is particularly striking in the two small openings of the <em>g</em>.

The heavier weights suit short names on packaging and book covers. Regular leaves more room for detail in a longer editorial heading. For a numbered series of covers, the default tabular figures keep the issue number at a consistent width, with proportional figures available for dates set within a title.`,
  glyphSource: "/assets/fonts/mioya/MioyaVF.woff2",
  fontFile: "/assets/fonts/mioya/glyphs-regular.woff2",
  features: [
    standardLigatures(["fi", "fl"]),
    {
      type: "figures", title: "Figures",
      examples: [
        { text: "1234567890", label: "Tabular Lining (default)", options: { features: "normal" } },
        { text: "1234567890", label: "Proportional Lining: 'pnum'", options: { features: { pnum: 1 } } },
        { text: "1/2 3/4", label: "Fractions: 'frac'", options: { features: { frac: 1 } } },
        { text: "123", reference: "H", label: "Numerators: 'numr'", options: { features: { numr: 1 } } },
        { text: "123", reference: "H", label: "Denominators: 'dnom'", options: { features: { dnom: 1 } } },
        { text: "123", reference: "H", label: "Subscripts: 'subs'", options: { features: { subs: 1 } } },
        { text: "123", reference: "H", label: "Scientific Inferiors: 'sinf'", options: { features: { sinf: 1 } } },
        { text: "123", reference: "H", label: "Superscripts: 'sups'", options: { features: { sups: 1 } } }
      ]
    },
    {
      type: "comparison", title: "Case Sensitive Forms", code: "font-feature-settings: 'case';",
      before: { features: { case: 0 } }, after: { features: { case: 1 } }, examples: ["(H)", "H–H", "«A»"]
    }
  ]
};

export default typeface;
