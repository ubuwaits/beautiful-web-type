import { weights } from "@/content/weights";
import { ordinals, standardLigatures } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "libre-caslon-condensed",
  name: "Libre Caslon Condensed",
  dateAdded: "2026-11-02T21:02:14+01:00",
  category: "Serif",
  styles: "Variable",
  glyphCount: 561,
  italic: true,
  weights: weights(400, 500, 600, 700),
  latestRelease: { version: "v2.000", date: "31 Jul 2026" },
  projectUrl: "https://github.com/ertekinno/libre-caslon-condensed",
  gFontsUrl: "https://fonts.google.com/specimen/Libre+Caslon+Condensed",
  creator: { name: "Ertekin Erdin", url: "https://github.com/ertekinno" },
  summary: "Libre Caslon Condensed adapts Caslon’s Old Style forms to narrow proportions, with variable weight and true italics for headlines, pull quotes, and packaging.",
  description: `Ertekin Erdin adapted Pablo Impallari and Rodrigo Fuenzalida’s Libre Caslon for settings where a headline has to fit a narrow column. Libre Caslon Condensed keeps the bracketed serifs and varied stroke widths of the English old-style design.

Compare the lowercase <em>o</em> with the same letter in Libre Caslon Text. The oval is narrower and the sides run straighter for much of its height. The lowercase <em>f</em> still has room for a broad hook, and the tail of the capital <em>Q</em> curls back beneath the bowl.

Of the three Libre Caslon families, Condensed offers the most flexibility in weight. The variable roman and italic both run from Regular to Bold. The intermediate weights are useful for giving a subheading a little more emphasis while keeping its fine strokes visible.

In a newspaper layout, Condensed can carry a long headline above columns of Libre Caslon Text. Its italic also works well for a pull quote in the margin, where the narrow letters allow more of a phrase to stay together on each line.`,
  familyFaces: ["Libre Caslon Text", "Libre Caslon Display"],
  fontFile: "/assets/fonts/libre-caslon-condensed/LibreCaslonCondensed.woff2",
  features: [
    standardLigatures(["ff", "fi", "fl", "ffi", "ffl"]),
    {
      type: "comparison", title: "Discretionary Ligatures", code: "font-feature-settings: 'dlig';",
      before: { features: { dlig: 0 } }, after: { features: { dlig: 1 } }, examples: ["ct", "st", "fb", "ft"]
    },
    {
      type: "figures", title: "Figures",
      examples: [
        { text: "1234567890", label: "Proportional Lining (default)", options: { features: "normal" } },
        { text: "1234567890", label: "Tabular Lining: 'tnum'", options: { features: { tnum: 1 } } },
        { text: "1234567890", label: "Proportional Oldstyle: 'onum'", options: { features: { onum: 1 } } },
        { text: "1234567890", label: "Tabular Oldstyle: 'onum', 'tnum'", options: { features: { onum: 1, tnum: 1 } } },
        { text: "1/2 3/4", label: "Fractions: 'frac'", options: { features: { frac: 1 } } },
        { text: "0", label: "Slashed Zero: 'zero'", options: { features: { zero: 1 } } },
        { text: "123", reference: "H", label: "Subscripts: 'subs'", options: { features: { subs: 1 } } },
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
