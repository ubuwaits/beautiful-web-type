import { weights } from "@/content/weights";
import { ordinals, standardLigatures } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "instrument-serif",
  name: "Instrument Serif",
  dateAdded: "2025-06-05T16:04:17+02:00",
  category: "Serif",
  styles: 1,
  glyphCount: 377,
  italic: true,
  weights: weights(400),
  latestRelease: {
    version: "v1.000",
    date: "20 Mar 2023"
  },
  projectUrl: "https://github.com/Instrument/instrument-serif",
  gFontsUrl: "https://fonts.google.com/specimen/Instrument+Serif",
  creator: {
    name: "Rodrigo Fuenzalida",
    url: "https://www.instagram.com/erre.efe"
  },
  summary: "Instrument Serif is Rodrigo Fuenzalida’s narrow, high-contrast display serif, with a flowing italic for editorial headlines, mastheads, and short titles.",
  description: `Designed by Chilean type designer Rodrigo Fuenzalida under the creative direction of Jordan Egstad for the Portland-based agency Instrument, Instrument Serif is an open-source condensed display serif created for the studio’s 2022 rebrand and released on Google Fonts in 2023. Built as the high-contrast counterpart to Instrument Sans, it offers a contemporary interpretation of condensed old-style serifs. Moving away from the low-contrast uniformity of everyday screen grotesques, the design recalls late-twentieth-century editorial headlines and advertising typography—particularly condensed classics like Apple Garamond and ITC Garamond.

Anatomically, Instrument Serif pairs narrow horizontal compression with sharp stroke contrast. Rather than mechanically squeezing a wider book face, Fuenzalida drew the letterforms around tall, vaulted counters and slender vertical stems that hold together naturally inside tight measures. Finely bracketed serifs taper to crisp terminations, while expressive drop terminals temper the upright structure. At display scale, close spacing pulls deep downstrokes and delicate hairlines into a taut, lively headline rhythm—though those narrow proportions and fine details make it ill-suited to small running prose.

Unlike its variable sans-serif sibling, Instrument Serif ships as a focused static pair consisting of a single Regular (400) weight and a companion Italic. Without heavier weights to rely on, typographic hierarchy depends on scale and contrast in posture. Its true cursive italic breaks sharply from the upright roman, leaning forward at a steep angle with pointed-pen curves and brisk exits that give emphasized words unmistakable contrast inside a title.

Instrument Serif excels in hero web headings, editorial mastheads, posters, lookbooks, packaging, and brand identities where narrow widths let large titles sit cleanly inside tight layouts. Designed to anchor the display tier alongside Instrument Sans, it also pairs cleanly with understated neo-grotesques like Inter or monospaced companions for body copy and interface labels. Released under the SIL Open Font License on Google Fonts and GitHub, its two static styles contain 374 glyphs spanning Latin and Latin Extended sets across 86 languages.`,
  familyFaces: [
    "Instrument Sans"
  ],
  fontFile: "/assets/fonts/instrument-serif/InstrumentSerif-Regular.woff2",
  features: [
    standardLigatures(["ffi", "ffl", "fi", "fl"], { contextual: true }),
    {
      type: "comparison",
      title: "Discretionary Ligatures",
      code: "font-feature-settings: 'dlig';",
      before: { features: { dlig: 0 } },
      after: { features: { dlig: 1 } },
      examples: ["fb", "fh", "qj"]
    },
    {
      type: "figures",
      title: "Figures",
      options: { direction: "auto", features: "normal" },
      examples: [{ text: "1234567890", label: "Proportional Lining (default)" }]
    },
    ordinals(["3a", "4o"]),
    {
      type: "comparison",
      title: "Stylistic Sets",
      code: "font-feature-settings: 'ss--';",
      before: { features: { ss01: 0 } },
      after: { features: { ss01: 1 } },
      examples: [{ text: "agcd", label: "'ss01'" }]
    }
  ],
};

export default typeface;
