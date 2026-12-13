import { weights } from "@/content/weights";
import { ordinals, standardLigatures } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "schibsted-grotesk",
  name: "Schibsted Grotesk",
  dateAdded: "2026-10-31T21:47:33+01:00",
  category: "Sans-Serif",
  styles: "Variable",
  glyphCount: 583,
  italic: true,
  weights: weights(400, 500, 600, 700, 800, 900),
  latestRelease: { version: "v1.100", date: "3 Mar 2023" },
  projectUrl: "https://github.com/schibsted/schibsted-grotesk",
  gFontsUrl: "https://fonts.google.com/specimen/Schibsted+Grotesk",
  creator: { name: "Bakken & Bæck", url: "https://bakkenbaeck.com" },
  summary: "Schibsted Grotesk is Bakken & Bæck’s variable sans serif, moving from restrained interface text to muscular newspaper-inspired headings with companion italics.",
  description: `Bakken & Bæck developed Schibsted Grotesk with the brand team at Schibsted, the Nordic media group behind newspapers including <em>Aftenposten</em> and <em>Aftonbladet</em>. The family carries some of the weight and compact detail of newspaper headlines into a sans serif for digital publishing.

In Regular, the lowercase has a generous x-height and the strokes thin where they join. Look at the narrow link between the two bowls of the <em>g</em>. Both openings remain distinct, even in a small byline. The capital <em>Q</em> has an unusually short tail that drops straight down before turning right.

As the weight approaches Black, the space inside the <em>e</em> narrows to a slit and the joints become more angular. That change gives the heaviest weights a much denser texture than the styles used for interface text. The variable family includes matching italics throughout the range.

A news homepage can put that difference to work. Regular handles timestamps and summaries, Medium picks out section links, and Black gives the lead story a clear place at the top of the page. Tabular figures keep scores aligned as results change.`,
  fontFile: "/assets/fonts/schibsted-grotesk/SchibstedGrotesk.woff2",
  features: [
    standardLigatures(["ff", "fi", "fl", "ffi", "ffl"]),
    {
      type: "comparison",
      title: "Discretionary Ligatures",
      code: "font-feature-settings: 'dlig';",
      before: { features: { dlig: 0 } },
      after: { features: { dlig: 1 } },
      examples: ["fĳ", "ffĳ"]
    },
    {
      type: "figures",
      title: "Figures",
      examples: [
        { text: "1234567890", label: "Proportional Lining (default)", options: { features: "normal" } },
        { text: "1234567890", label: "Tabular Lining: 'tnum'", options: { features: { tnum: 1 } } },
        { text: "1/2 3/4", label: "Fractions: 'frac'", options: { features: { frac: 1 } } },
        { text: "0", label: "Slashed Zero: 'zero'", options: { features: { zero: 1 } } },
        { text: "123", reference: "H", label: "Numerators: 'numr'", options: { features: { numr: 1 } } },
        { text: "123", reference: "H", label: "Denominators: 'dnom'", options: { features: { dnom: 1 } } },
        { text: "123", reference: "H", label: "Superscripts: 'sups'", options: { features: { sups: 1 } } }
      ]
    },
    ordinals(["No."]),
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
