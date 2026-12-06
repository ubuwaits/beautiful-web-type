import { weights } from "@/content/weights";
import { ordinals, standardLigatures } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "archivo",
  name: "Archivo",
  dateAdded: "2018-10-15",
  category: "Sans-Serif",
  styles: 8,
  glyphCount: 834,
  italic: true,
  weights: weights(400, 500, { weight: 600, name: "Semi-Bold" }, 700),
  latestRelease: {
    version: "v2.001",
    date: "1 Feb 2021"
  },
  projectUrl: "https://github.com/Omnibus-Type/Archivo",
  gFontsUrl: "https://fonts.google.com/specimen/Archivo",
  creator: {
    name: "Omnibus-Type",
    url: "https://www.omnibus-type.com"
  },
  summary: "Archivo is a variable sans serif rooted in American commercial gothics, combining compact proportions with a broad weight range for text and headlines.",
  description: `Designed by Héctor Gatti with the Omnibus-Type collective in Buenos Aires, Archivo is a grotesque sans-serif rooted in late nineteenth-century American gothics. Rather than adopting the cool neutrality of mid-century Swiss modernism, Gatti drew from the sturdy commercial faces that anchored industrial-era broadsides, trade catalogs, and newspaper headlines. Originally built for headlines, highlights, and technical captions—and recognized at the Tipos Latinos biennial—it has since matured into a comprehensive open-source typographic system.

Archivo pairs compact proportions with a steady horizontal drive. Its letterforms retain the direct construction of early grotesques: horizontal strokes shear off cleanly, apertures stay moderately closed, and curved shapes carry a slightly rectangular silhouette refined through optical adjustments rather than rigid geometry. Even at small sizes, a generous x-height and clear interior counters prevent crowding, producing an even, readable grey across dense copy.

Its standout quality is its structural range across both weight and width. Offered as a variable font spanning weight and width axes—alongside dedicated cuts like Archivo Black and Archivo Narrow—the family moves smoothly from light text weights to heavy, block-like display styles and tightly set columns. Across those extremes, it keeps its proportions disciplined and its counters clear, avoiding the cramped feel that often holds historic gothics back on screen.

Archivo thrives in editorial layouts, news sites, technical documentation, and information-dense interfaces that need clear hierarchy. Its condensed widths handle narrow columns, tables, and UI labels efficiently, while heavier weights command attention in headlines and posters; it holds up well as a self-contained family or paired with a warmer serif. Complete with matching italics, variable axes for precise tuning, and broad multilingual Latin coverage, it handles both print and digital systems with ease.`,
  familyFaces: [
    "Archivo Black"
  ],
  fontFile: "/assets/fonts/archivo/Archivo-Regular.woff2",
  features: [
    standardLigatures(["ff", "fi", "fl", "ffi", "ffl"], { contextual: true }),
    {
      type: "figures",
      title: "Figures",
      options: { direction: "auto" },
      examples: [
        { text: "1234567890", label: "Proportional Lining (default)", options: { features: "normal" } },
        { text: "1234567890", label: "Tabular Lining: 'lnum', 'tnum'", options: { features: { lnum: 1, tnum: 1 } } },
        { text: "1234567890", label: "Proportional Oldstyle: 'onum'", options: { features: { onum: 1 } } },
        { text: "1234567890", label: "Tabular Oldstyle: 'onum', 'tnum'", options: { features: { onum: 1, tnum: 1 } } },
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
      title: "Case Sensitive Forms",
      code: "font-feature-settings: 'case';",
      before: { features: { case: 0 } },
      after: { features: { case: 1 } },
      examples: ["–—"]
    }
  ],
};

export default typeface;
