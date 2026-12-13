import { weights } from "@/content/weights";
import { ordinals } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "space-mono",
  name: "Space Mono",
  dateAdded: "2019-01-08T18:47:58+01:00",
  category: "Monospaced",
  styles: 4,
  glyphCount: 765,
  italic: true,
  weights: weights(400, 700),
  latestRelease: {
    version: "v1.003",
    date: "22 Jan 2025"
  },
  projectUrl: "https://github.com/googlefonts/spacemono",
  gFontsUrl: "https://fonts.google.com/specimen/Space+Mono",
  creator: {
    name: "Colophon Foundry",
    url: "https://www.colophon-foundry.org"
  },
  summary: "Space Mono is Colophon Foundry’s monospaced display family, with geometric forms and retro-futuristic details for editorial headings, posters, and identities.",
  description: `Colophon Foundry designed Space Mono for Google Fonts in 2016. A monospaced family intended for display, it draws on the geometric lettering of 1960s and 1970s advertising and the type used in early computer graphics.

Every character occupies the same width. Long horizontal strokes fill the space around the narrow <em>i</em> and <em>l</em>, while the capital <em>M</em> is tightly folded into its allotted space. The round bowl and square-ended descender of the <em>g</em> bring both kinds of shape into a single letter.

Space Mono comes in Regular and Bold, each with a matching italic. The zero has a central dot, and a stylistic set offers alternate forms of <em>a</em>, <em>g</em>, <em>i</em>, and <em>l</em>. Even the oldstyle figures keep the same fixed width as the capitals.

That predictable spacing is useful on a festival poster or a record sleeve. Track numbers, running times, and titles can share a grid, with changes of weight or posture leaving the columns intact. Space Grotesk carries many of the same details into longer, proportionally spaced text.`,
  familyFaces: [
    "Space Grotesk"
  ],
  fontFile: "/assets/fonts/space-mono/spacemono-regular.woff2",
  features: [
    {
      type: "comparison",
      title: "Standard Ligatures",
      code: "font-feature-settings: 'liga';",
      before: { italic: true, features: { liga: 0 } },
      after: { features: { liga: 1, clig: 1 }, italic: true },
      examples: [{ text: "fi", label: "'liga' · Italic" }]
    },
    {
      type: "comparison",
      title: "Discretionary Ligatures",
      code: "font-feature-settings: 'dlig';",
      before: { features: { dlig: 0 } },
      after: { features: { dlig: 1 } },
      examples: ["fi", "fl"]
    },
    {
      type: "figures",
      title: "Figures",
      options: { direction: "auto" },
      examples: [
        { text: "1234567890", label: "Tabular Lining (default)", options: { features: "normal" } },
        { text: "1234567890", label: "Tabular Oldstyle: 'onum'", options: { features: { onum: 1 } } },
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
      examples: [
        { text: "BDJ", label: "'ss01'", before: { features: { ss01: 0 } }, after: { features: { ss01: 1 } } },
        { text: "agil", label: "'ss02'", before: { features: { ss02: 0 } }, after: { features: { ss02: 1 } } }
      ]
    },
    {
      type: "comparison",
      title: "Case Sensitive Forms",
      code: "font-feature-settings: 'case';",
      before: { features: { case: 0 } },
      after: { features: { case: 1 } },
      examples: ["#$*@", "£¥§©"]
    }
  ],
};

export default typeface;
