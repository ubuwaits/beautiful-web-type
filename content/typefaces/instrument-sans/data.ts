import { weights } from "@/content/weights";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "instrument-sans",
  name: "Instrument Sans",
  dateAdded: "2025-06-05T20:19:58+02:00",
  category: "Sans-Serif",
  styles: "Variable",
  glyphCount: 501,
  italic: true,
  weights: weights(400, 500, { weight: 600, name: "Semi-Bold" }, 700),
  latestRelease: {
    version: "v1.000",
    date: "20 Mar 2023"
  },
  projectUrl: "https://github.com/Instrument/instrument-sans",
  gFontsUrl: "https://fonts.google.com/specimen/Instrument+Sans",
  creator: {
    name: "Rodrigo Fuenzalida",
    url: "https://www.instagram.com/erre.efe"
  },
  summary: "Instrument Sans is a variable grotesque by Rodrigo Fuenzalida, balancing restrained forms with stylistic alternatives for interfaces and editorial layouts.",
  description: `Designed for the design agency Instrument by Chilean type designer Rodrigo Fuenzalida under the creative direction of Jordan Egstad, Instrument Sans was released open-source on Google Fonts in 2023 under the SIL Open Font License. Grounded in neo-grotesque traditions, it balances structured precision with subtle notes of playfulness. Built to anchor Instrument’s brand across modern interfaces and editorial spaces, the family adapts disciplined grotesque forms into a flexible contemporary workhorse.

Anatomically, Instrument Sans pairs a clean neo-grotesque skeleton with balanced proportions and open apertures that keep text crisp and uncrowded at small screen sizes. Deliberately cut terminals give words a composed, architectural edge, while subtle organic tension in its curves keeps the letterforms from feeling rigid or overly geometric. Set in running copy, those measured contours weave an even, approachable grey texture that holds together cleanly across compact UI labels, captions, and continuous prose.

Rather than stretching to ultra-thin or expanded extremes, its variable architecture focuses on everyday versatility across weight (<code>wght</code>, running continuously from Regular 400 to Bold 700) and width (<code>wdth</code>, spanning condensed 75 to normal 100), backed by companion italics. What sets Instrument Sans apart is its suite of twelve OpenType stylistic sets (<code>ss01</code>–<code>ss12</code>), which let designers tune its personality without leaving the family. Toggleable alternates include rounded punctuation and tittles, a single-story <em>a</em>, a rounded-descender <em>y</em>, a spurless <em>G</em>, a straight-leg <em>R</em>, an angled <em>M</em>, and an <em>Et</em>-style ampersand.

Instrument Sans excels in digital products, brand systems, web interfaces, dashboards, and editorial layouts, using its condensed widths for tight labels or navigation bars and its heavier weights for clean hierarchy. For high-contrast display headlines, it pairs naturally with its sibling face, Instrument Serif—though projects needing Light or Black cuts will feel the boundary of its four-weight range. Covering 389 Latin-based languages, the family rounds out its toolkit with proportional and tabular figures, standard ligatures, ordinals, and case-sensitive punctuation.`,
  familyFaces: [
    "Instrument Serif"
  ],
  fontFile: "/assets/fonts/instrument-sans/InstrumentSans.woff2",
  features: [
    {
      type: "comparison",
      title: "Standard Ligatures",
      code: "font-feature-settings: 'liga', 'clig';",
      before: { features: { liga: 0 } },
      after: { features: { liga: 1, clig: 1 } },
      examples: ["ffi", "ffl", "fi", "fl", "->"]
    },
    {
      type: "figures",
      title: "Figures",
      responsive: false,
      examples: [
        {
          text: "1234567890",
          label: "Proportional Lining (default): 'pnum'",
          options: { features: { lnum: 1, pnum: 1 } }
        },
        { text: "1234567890", label: "Tabular Lining: 'tnum'", options: { features: { lnum: 1, tnum: 1 } } },
        { text: "+−×÷=", label: "Proportional Symbols: 'pnum'", options: { features: { lnum: 1, pnum: 1 } } },
        { text: "+−×÷=", label: "Tabular Symbols: 'tnum'", options: { features: { lnum: 1, tnum: 1 } } }
      ]
    },
    {
      type: "comparison",
      title: "Ordinals",
      code: "font-feature-settings: 'ordn';",
      after: { features: { ordn: 1 } },
      examples: ["3a", "4o"]
    },
    {
      type: "comparison",
      title: "Alternate Glyph Forms",
      code: "font-feature-settings: 'ss--';",
      examples: [
        { text: "ffi", label: "'ss01'", after: { features: { ss01: 1 } } },
        { text: "a", label: "'ss02'", after: { features: { ss02: 1 } } },
        { text: "y", label: "'ss03'", after: { features: { ss03: 1 } } },
        { text: "Kk", label: "'ss04'", after: { features: { ss04: 1 } } },
        { text: "M", label: "'ss06'", after: { features: { ss06: 1 } } },
        { text: "J", label: "'ss08'", after: { features: { ss08: 1 } } },
        { text: "Q", label: "'ss09'", after: { features: { ss09: 1 } } },
        { text: "2", label: "'ss10'", after: { features: { ss10: 1 } } }
      ]
    },
    {
      type: "comparison",
      title: "Case Sensitive Forms",
      code: "font-feature-settings: 'case';",
      after: { features: { case: 1 } },
      examples: ["(A)", "{A}", "[A]"]
    }
  ],
};

export default typeface;
