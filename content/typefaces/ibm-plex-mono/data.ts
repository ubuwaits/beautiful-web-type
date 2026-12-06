import { weights } from "@/content/weights";
import { ordinals } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "ibm-plex-mono",
  name: "IBM Plex Mono",
  dateAdded: "2018-11-02T13:52:39+01:00",
  category: "Monospaced",
  styles: 16,
  glyphCount: 1207,
  italic: true,
  weights: weights(
    100,
    { weight: 200, name: "Extra-Light" },
    300,
    400,
    { weight: 450, name: "Text" },
    500,
    { weight: 600, name: "Semi-Bold" },
    700
  ),
  latestRelease: {
    version: "v2.5.0",
    date: "11 Jun 2026"
  },
  projectUrl: "https://github.com/IBM/plex",
  gFontsUrl: "https://fonts.google.com/specimen/IBM+Plex+Mono",
  creator: {
    name: "Mike Abbink & Bold Monday",
    url: "https://boldmonday.com"
  },
  summary: "IBM Plex Mono pairs fixed-width spacing with engineered details and cursive italics, serving code editors, terminals, technical captions, and tabular data.",
  description: `Directed by Mike Abbink in collaboration with Dutch foundry Bold Monday (led by Paul van der Laan and Pieter van Rosmalen) and released open-source in 2017, IBM Plex Mono is the fixed-pitch member of IBM’s Plex superfamily. Drawing on IBM’s industrial design heritage and the utilitarian clarity of Selectric typewriters and mainframe terminals, it was built to bring warmth and human balance to technical typography. Rather than treating monospace as an afterthought, it integrates fixed-width lettering into a cohesive corporate system alongside IBM Plex Sans and IBM Plex Serif.

Working within a fixed-pitch grid, IBM Plex Mono balances sturdy proportions with open counters so lines stay legible at small sizes and on lower-resolution screens. Its signature 45-degree chamfers at inner stroke junctions lend crisp architectural angles without feeling overly rigid. Lookalike characters receive clear separation—including a dotted zero by default, a crossbarred capital <em>I</em>, and a curved tail on lowercase <em>l</em>—helping code and alphanumeric strings scan quickly.

What sets IBM Plex Mono apart from many monospaced typefaces is its true cursive italic rather than a mechanically slanted oblique. Drawn with single-storey <em>a</em>, flowing terminal strokes, and lively movement while holding strictly to the monospaced pitch, the italic brings genuine contrast to comments, quotes, and technical callouts. Spanning eight weights from Thin to Bold in both static styles and a variable font, it also provides OpenType stylistic sets for switching to a simple <em>a</em> or <em>g</em>, a slashed or plain zero, fractions, and ordinals.

IBM Plex Mono excels in code editors, terminals, technical documentation, data tables, and financial ledgers where column alignment and character clarity are essential. It pairs naturally with IBM Plex Sans and IBM Plex Serif for interfaces, editorial layouts, and presentations that mix prose with code or structured data. Released under the SIL Open Font License with broad multilingual coverage across Latin and Cyrillic scripts, it delivers dependable technical precision across print and digital environments.`,
  familyFaces: [
    "IBM Plex Sans",
    "IBM Plex Sans Condensed",
    "IBM Plex Serif"
  ],
  fontFile: "/assets/fonts/ibm-plex-mono/IBMPlexMono-Regular.woff2",
  features: [
    {
      type: "figures",
      title: "Figures",
      options: { direction: "auto" },
      examples: [
        { text: "1234567890", label: "Tabular Lining (default)", options: { features: "normal" } },
        { text: "1234567890", label: "Tabular Oldstyle: 'onum'", options: { features: { onum: 1 } } },
        { text: "1/2 3/4", label: "Fractions: 'frac'", options: { features: { frac: 1 } } },
        { text: "0", label: "Slashed Zero: 'zero'", options: { features: { zero: 1 } } },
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
        { text: "a", label: "'ss01'", before: { features: { ss01: 0 } }, after: { features: { ss01: 1 } } },
        { text: "g", label: "'ss02'", before: { features: { ss02: 0 } }, after: { features: { ss02: 1 } } },
        { text: "0", label: "'ss03'", before: { features: { ss03: 0 } }, after: { features: { ss03: 1 } } },
        { text: "0", label: "'ss04'", before: { features: { ss04: 0 } }, after: { features: { ss04: 1 } } },
        { text: "ß", label: "'ss05'", before: { features: { ss05: 0 } }, after: { features: { ss05: 1 } } },
        { text: "#", label: "'ss06'", before: { features: { ss06: 0 } }, after: { features: { ss06: 1 } } },
        { text: "ѝ", label: "'ss07'", before: { features: { ss07: 0 } }, after: { features: { ss07: 1 } } },
        { text: "l", label: "'ss08'", before: { features: { ss08: 0 } }, after: { features: { ss08: 1 } } }
      ]
    }
  ],
};

export default typeface;
