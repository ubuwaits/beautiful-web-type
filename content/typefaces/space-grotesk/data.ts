import { weights } from "@/content/weights";
import { ordinals, standardLigatures } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "space-grotesk",
  name: "Space Grotesk",
  dateAdded: "2019-02-01T16:14:15+01:00",
  category: "Sans-Serif",
  styles: "Variable",
  glyphCount: 1001,
  weights: weights(300, 400, 500, { weight: 600, name: "SemiBold" }, 700),
  latestRelease: {
    version: "v2.0.0",
    date: "29 Oct 2020"
  },
  projectUrl: "https://github.com/floriankarsten/space-grotesk",
  creator: {
    name: "Florian Karsten",
    url: "https://fonts.floriankarsten.com/space-grotesk"
  },
  summary: "Space Grotesk is Florian Karsten’s proportional adaptation of Space Mono, retaining mechanical quirks in a variable sans serif for web headings and identities.",
  description: `In 2018, Czech designer Florian Karsten adapted Colophon Foundry’s Space Mono for proportional spacing. In Space Grotesk, each letter takes up as much room as its shape requires, but much of the original fixed-width design is still visible.

The difference is clear in <em>mill</em>. The <em>m</em> spreads out, the <em>i</em> loses its long horizontal strokes, and the two narrow <em>l</em>s sit close together. Other details survive almost unchanged. The descenders of the <em>g</em> and <em>y</em> turn sharply to the left and end in long, flat strokes.

The variable family runs from Light to Bold. Separate stylistic sets allow changes to the <em>a</em>, <em>g</em>, and <em>y</em>, so a designer can keep one of those distinctive descenders while replacing the other. The figures include proportional and tabular options.

The irregular details are most apparent in headings and short introductions. For a program of events, Space Grotesk can carry names and descriptions while Space Mono keeps the times and room numbers aligned in a narrow column.`,
  familyFaces: [
    "Space Mono"
  ],
  fontFile: "/assets/fonts/space-grotesk/glyphs-regular.woff2",
  glyphSource: "/assets/fonts/space-grotesk/SpaceGroteskVariable.woff2",
  features: [
    standardLigatures(["ff", "ffi", "fi", "fl", "ffl"], { contextual: true }),
    {
      type: "figures",
      title: "Figures",
      options: { direction: "auto" },
      examples: [
        { text: "1234567890", label: "Proportional Lining (default)", options: { features: "normal" } },
        { text: "1234567890", label: "Tabular Lining: 'lnum', 'tnum'", options: { features: { lnum: 1, tnum: 1 } } },
        { text: "1234567890", label: "Proportional Oldstyle: 'onum'", options: { features: { onum: 1 } } },
        { text: "1/2 3/4", label: "Fractions: 'frac'", options: { features: { frac: 1 } } },
        { text: "0", label: "Slashed Zero: 'zero'", options: { features: { zero: 1 } } },
        { text: "123", label: "Numerators: 'numr'", reference: "H", options: { features: { numr: 1 } } },
        { text: "123", label: "Denominators: 'dnom'", reference: "H", options: { features: { dnom: 1 } } },
        { text: "123", label: "Subscripts: 'subs'", reference: "H", options: { features: { subs: 1 } } },
        { text: "123", label: "Scientific Inferiors: 'sinf'", reference: "H", options: { features: { sinf: 1 } } },
        { text: "123", label: "Superscripts: 'sups'", reference: "H", options: { features: { sups: 1 } } }
      ]
    },
    ordinals(["3a", "4o", "No."]),
    {
      type: "comparison",
      title: "Stylistic Sets",
      code: "font-feature-settings: 'ss--';",
      examples: [
        { text: "a", label: "'ss01'", before: { features: { ss01: 0 } }, after: { features: { ss01: 1 } } },
        { text: "g", label: "'ss02'", before: { features: { ss02: 0 } }, after: { features: { ss02: 1 } } },
        { text: "y", label: "'ss03'", before: { features: { ss03: 0 } }, after: { features: { ss03: 1 } } },
        { text: "JBD", label: "'ss04'", before: { features: { ss04: 0 } }, after: { features: { ss04: 1 } } },
        { text: "I", label: "'ss05'", before: { features: { ss05: 0 } }, after: { features: { ss05: 1 } } }
      ]
    },
    {
      type: "comparison",
      title: "Case Sensitive Forms",
      code: "font-feature-settings: 'case';",
      before: { features: { case: 0 } },
      after: { features: { case: 1 } },
      examples: ["¦/\\@", "¿()[", "(A)"]
    }
  ],
};

export default typeface;
