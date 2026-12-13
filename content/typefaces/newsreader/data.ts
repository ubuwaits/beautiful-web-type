import { weights } from "@/content/weights";
import { ordinals, standardLigatures } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "newsreader",
  name: "Newsreader",
  dateAdded: "2026-10-31T22:00:54+01:00",
  category: "Serif",
  styles: "Variable",
  glyphCount: 658,
  italic: true,
  weights: weights(200, 300, 400, 500, 600, 700, 800),
  latestRelease: { version: "v1.003", date: "26 Nov 2020" },
  projectUrl: "https://github.com/productiontype/Newsreader",
  gFontsUrl: "https://fonts.google.com/specimen/Newsreader",
  creator: { name: "Production Type", url: "https://productiontype.com" },
  summary: "Newsreader is Production Type’s variable serif for screen reading, with optical sizes, true italics, and a broad weight range for articles and editorial titles.",
  description: `Production Type designed Newsreader for Google Fonts with the different scales of a news page in mind. A reader might encounter the same story first as a headline, then as a summary in a feed, and finally as several screens of continuous text.

At the smallest optical sizes, Newsreader has a large lowercase, sturdy serifs, and generous spacing. In a word like <em>read</em>, there’s a clear gap between the end of the <em>r</em> and the curve of the <em>e</em>. The fine strokes are substantial enough to keep the outlines intact at caption sizes.

As the optical size increases, the letters draw closer together and the contrast between thick and thin strokes becomes more pronounced. The tail of the capital <em>Q</em> changes from a short, thick sweep to a fine, extended curve. The optical-size axis runs from 6 to 72 in both roman and italic.

Weight varies independently from ExtraLight to ExtraBold. That gives an editor a way to distinguish a standfirst from the article below it with a modest increase in weight, while reserving the sharper display drawing for the headline.`,
  fontFile: "/assets/fonts/newsreader/Newsreader.woff2",
  features: [
    { type: "axis", title: "Optical Size", axis: "opsz", text: "Optical", values: [6, 18, 72] },
    standardLigatures(["ff", "fi", "fl", "ffi", "ffl"]),
    {
      type: "figures",
      title: "Figures",
      examples: [
        { text: "1234567890", label: "Tabular Lining (default)", options: { features: "normal" } },
        { text: "1234567890", label: "Proportional Lining: 'pnum'", options: { features: { pnum: 1 } } },
        { text: "123", reference: "H", label: "Superscripts: 'sups'", options: { features: { sups: 1 } } }
      ]
    },
    ordinals(["No", "no"]),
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
