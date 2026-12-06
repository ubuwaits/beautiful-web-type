import { weights } from "@/content/weights";
import { ordinals, standardLigatures } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "ibm-plex-sans-condensed",
  name: "IBM Plex Sans Condensed",
  dateAdded: "2018-11-01T11:13:21+01:00",
  category: "Sans-Serif",
  styles: 16,
  glyphCount: 1024,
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
    version: "v2.0.0",
    date: "4 Dec 2025"
  },
  projectUrl: "https://github.com/IBM/plex",
  gFontsUrl: "https://fonts.google.com/specimen/IBM+Plex+Sans+Condensed",
  creator: {
    name: "Mike Abbink & Bold Monday",
    url: "https://boldmonday.com"
  },
  summary: "IBM Plex Sans Condensed adapts the Plex family to narrow columns, with eight weights and true italics for data tables, sidebars, captions, and compact layouts.",
  description: `Directed by Mike Abbink in collaboration with Dutch foundry Bold Monday and released open-source in 2017–2018 as part of IBM’s Plex superfamily, IBM Plex Sans Condensed is a condensed sans-serif built for tight spaces and high-density layouts. Extending the human-meets-machine philosophy of IBM Plex Sans, it was redrawn with narrower proportions for data tables, software sidebars, technical documentation, and compact mobile interfaces. Rather than squashing standard outlines mechanically, its letterforms and spacing were adjusted specifically for condensed widths.

Compacting a typeface without losing clarity demands careful balance across tight contours. IBM Plex Sans Condensed preserves the family’s generous x-height, subtle engineered chamfers, and open counters while subtly flattening horizontal curves so forms sit cleanly in narrow measures. That disciplined geometry produces a taut, orderly rhythm that keeps dense columns of text and figures readable even at small sizes.

What sets IBM Plex Sans Condensed apart is how it pairs space-saving condensed proportions with a true cursive italic rather than a slanted oblique. Drawn with distinct terminals and lively movement against the upright roman, the italic adds unmistakable contrast for emphasis, labels, and captions even inside tight layouts. Spanning eight weights from Thin to Bold with matching italics, it maintains consistent voice and rhythm across the full condensed range.

IBM Plex Sans Condensed excels in data tables, dashboards, sidebars, compact UI controls, and multi-column editorial layouts where horizontal space is scarce. It pairs naturally with IBM Plex Sans for regular body copy and IBM Plex Serif or IBM Plex Mono for broader hierarchy. Released under the SIL Open Font License with tabular figures and broad Latin and Cyrillic coverage, it gives space-constrained designs crisp typographic order.`,
  familyFaces: [
    "IBM Plex Mono",
    "IBM Plex Sans",
    "IBM Plex Serif"
  ],
  fontFile: "/assets/fonts/ibm-plex-sans-condensed/IBMPlexSansCondensed-Regular.woff2",
  features: [
    standardLigatures(["fi"], { contextual: true }),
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
        { text: "ДЖК", label: "'ss06'", before: { features: { ss06: 0 } }, after: { features: { ss06: 1 } } }
      ]
    }
  ],
};

export default typeface;
