import { weights } from "@/content/weights";
import { ordinals, standardLigatures } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "aujournuit",
  name: "Aujournuit",
  dateAdded: "2026-11-02T22:26:05+01:00",
  category: "Display",
  styles: "Variable",
  glyphCount: 418,
  weights: weights(400),
  latestRelease: { version: "v1.006", date: "11 Mar 2026" },
  projectUrl: "https://github.com/collletttivo/aujournuit",
  creator: { name: "Teo Gaudet", url: "https://www.collletttivo.it/typefaces/aujournuit" },
  summary: "Aujournuit is a calligraphic display face by Téo Gaudet, with a variable width axis that stretches its contrasting strokes from condensed to expansive forms.",
  description: `Designed by French type designer Téo Gaudet and released in 2024 through the open-source collective Collletttivo, Aujournuit is a calligraphic display typeface inspired by mid-century print lettering. Its primary reference is the title lettering for “Chemins Perdus,” a 1956 feature in the French magazine <em>Constellation</em>. Rather than creating a strict historical revival, Gaudet translated those ink-heavy, irregular forms into a contemporary parametric display family.

Aujournuit is defined by sharp stroke contrast, elastic contours, and visible calligraphic movement. Fine hairlines swell quickly into heavy strokes that finish in soft, rounded, droplet-like terminals. Because its curves and proportions stay deliberately organic rather than strictly geometric, headlines carry a lively, hand-drawn presence that feels expressive without losing clarity.

Instead of expanding across conventional weights, the family is engineered entirely around an extreme variable width axis. Distributed as a continuous variable font alongside five static styles—Condensed, Densed, Regular, Wide, and Airy—its letterforms shift from tightly packed vertical silhouettes into broad, low-density horizontal shapes. As the width increases, interior counters open up and stroke contrast sharpens, giving the line an animated, shifting rhythm.

Built squarely for large-scale titling, Aujournuit shines on editorial mastheads, book jackets, posters, packaging, and cultural identities. Its wide horizontal range lets headlines act as flexible graphic elements—compressing into narrow columns or stretching boldly across a spread—while pairing naturally with restrained grotesques or simple serifs for body copy. Released open-source through Collletttivo, the variable font packs dramatic spatial control into a single display family.`,
  fontFile: "/assets/fonts/aujournuit/glyphs-regular.woff2",
  glyphSource: "/assets/fonts/aujournuit/Aujournuit.woff2",
  features: [
    { type: "axis", title: "Width", axis: "wdth", text: "Ink", values: [50, 75, 100, 175, 200] },
    standardLigatures(["ff", "fi", "fl", "ffi", "ffl"]),
    {
      type: "comparison", title: "Discretionary Ligatures", code: "font-feature-settings: 'dlig';",
      before: { features: { dlig: 0 } }, after: { features: { dlig: 1 } }, examples: ["ffk"]
    },
    {
      type: "comparison", title: "Zodiac Symbols", code: "font-feature-settings: 'clig';",
      before: { features: { clig: 0 } }, after: { features: { clig: 1 } }, examples: ["leo", "virgo", "aries", "venus"]
    },
    {
      type: "figures", title: "Figures",
      examples: [
        { text: "1234567890", label: "Proportional Lining (default)", options: { features: "normal" } },
        { text: "1/2 3/4", label: "Fractions: 'frac'", options: { features: { frac: 1 } } },
        { text: "123", reference: "H", label: "Superscripts: 'sups'", options: { features: { sups: 1 } } }
      ]
    },
    ordinals(["3a", "4o"]),
    {
      type: "comparison", title: "Stylistic Set 01", code: "font-feature-settings: 'ss01';",
      before: { features: { ss01: 0 } }, after: { features: { ss01: 1 } }, examples: ["A", "a", "j"]
    }
  ]
};

export default typeface;
