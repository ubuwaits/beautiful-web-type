import { weights } from "@/content/weights";
import { ordinals, standardLigatures } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "libre-caslon-text",
  name: "Libre Caslon Text",
  dateAdded: "2026-11-02T21:02:14+01:00",
  category: "Serif",
  styles: 3,
  glyphCount: 537,
  italic: true,
  weights: weights(400, { weight: 700, name: "Bold", italic: false }),
  latestRelease: { version: "v1.002", date: "25 Jul 2016" },
  projectUrl: "https://github.com/impallari/Libre-Caslon-Text",
  gFontsUrl: "https://fonts.google.com/specimen/Libre+Caslon+Text",
  creator: { name: "Impallari & Fuenzalida", url: "https://github.com/impallari/Libre-Caslon-Text" },
  summary: "Libre Caslon Text is an English Old Style revival by Impallari and Fuenzalida, with sturdy details and warm proportions for books, essays, and literary pages.",
  description: `Libre Caslon Text is Pablo Impallari and Rodrigo Fuenzalida’s interpretation of the English old-style types associated with William Caslon. It’s the member of the Libre Caslon family designed for sustained reading, with broad lowercase letters and enough weight in the fine strokes to hold up at paragraph sizes.

The difference is easy to see in the word <em>page</em>. The two bowls of the <em>g</em> have distinct shapes, with a small ear projecting to the right of the upper bowl. The <em>e</em> has a wide opening, and the curved joins between stems and serifs give the foot of the <em>p</em> a substantial base.

The three styles cover the essentials of a book page. Regular carries the text, Italic distinguishes titles and emphasis, and Bold gives short headings a darker color. The italic is available at the regular weight only.

For an essay with frequent dates, proportional oldstyle figures sit comfortably among the lowercase letters. In a chronology or an appendix, switching to tabular figures aligns the dates down the page. Libre Caslon Display makes a natural companion for chapter openers.`,
  familyFaces: ["Libre Caslon Condensed", "Libre Caslon Display"],
  fontFile: "/assets/fonts/libre-caslon-text/LibreCaslonText-Regular.woff2",
  features: [
    standardLigatures(["ff", "fi", "fl", "ffi", "ffl"]),
    {
      type: "comparison", title: "Discretionary Ligatures", code: "font-feature-settings: 'dlig';",
      before: { features: { dlig: 0 } }, after: { features: { dlig: 1 } }, examples: ["ct", "st"]
    },
    {
      type: "figures", title: "Figures",
      examples: [
        { text: "1234567890", label: "Proportional Lining (default)", options: { features: "normal" } },
        { text: "1234567890", label: "Tabular Lining: 'tnum'", options: { features: { tnum: 1 } } },
        { text: "1234567890", label: "Proportional Oldstyle: 'onum'", options: { features: { onum: 1 } } },
        { text: "1234567890", label: "Tabular Oldstyle: 'onum', 'tnum'", options: { features: { onum: 1, tnum: 1 } } },
        { text: "1/2 3/4", label: "Fractions: 'frac'", options: { features: { frac: 1 } } },
        { text: "123", reference: "H", label: "Numerators: 'numr'", options: { features: { numr: 1 } } },
        { text: "123", reference: "H", label: "Denominators: 'dnom'", options: { features: { dnom: 1 } } },
        { text: "123", reference: "H", label: "Scientific Inferiors: 'sinf'", options: { features: { sinf: 1 } } },
        { text: "123", reference: "H", label: "Superscripts: 'sups'", options: { features: { sups: 1 } } }
      ]
    },
    ordinals(["3a", "4o"]),
    {
      type: "comparison", title: "Stylistic Set 01", code: "font-feature-settings: 'ss01';",
      before: { italic: true, features: { ss01: 0 } }, after: { italic: true, features: { ss01: 1 } },
      examples: [{ text: "&", label: "'ss01' · Italic ampersand" }]
    }
  ]
};

export default typeface;
