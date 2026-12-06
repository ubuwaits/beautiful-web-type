import { weights } from "@/content/weights";
import { ordinals, standardLigatures } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "dm-serif-text",
  name: "DM Serif Text",
  dateAdded: "2026-11-03T10:03:53+01:00",
  category: "Serif",
  styles: 2,
  glyphCount: 355,
  italic: true,
  weights: weights(400),
  latestRelease: { version: "v5.200", date: "17 Oct 2019" },
  projectUrl: "https://github.com/googlefonts/dm-fonts",
  gFontsUrl: "https://fonts.google.com/specimen/DM+Serif+Text",
  creator: { name: "Colophon Foundry", url: "https://github.com/googlefonts/dm-fonts" },
  summary: "DM Serif Text is Colophon Foundry’s lower-contrast companion to DM Serif Display, with reinforced details and an italic for subheadings and shorter passages.",
  description: `Commissioned for DeepMind under the creative direction of MultiAdaptor and developed by London’s Colophon Foundry, DM Serif Text is a transitional serif released through Google Fonts in 2019. Derived from the Latin portion of Frank Grießhammer’s Source Serif Pro—a family rooted in the eighteenth-century types of Pierre-Simon Fournier—it serves as the lower-contrast optical counterpart to DM Serif Display, calibrated specifically for smaller point sizes.

Where its display sibling pushes stroke contrast for poster scale, DM Serif Text reinforces fine hairlines, crossbars, and bracketed serifs so letterforms hold together cleanly on screen and paper. It retains the upright posture, open counters, and rounded teardrop terminals on letters like <em>c</em>, <em>f</em>, and <em>r</em>, pairing a firm horizontal baseline with restrained calligraphic accents. More generous spacing relaxes the tight display rhythm, keeping characters clearly separated across continuous lines.

Like DM Serif Display, the family ships as a focused static pair of Regular and Italic rather than a full multi-weight system. Without a bold cut to lean on, hierarchy relies on scale and posture alone. Its true cursive italic provides a clear shift in voice, introducing single-storey constructions and flowing strokes that deliver emphasis without adding weight.

DM Serif Text excels in article introductions, chapter openers, subheadings, pull quotes, and shorter editorial essays where a bold weight is unnecessary. Within the DeepMind suite, it bridges the dramatic titling of DM Serif Display and the functional copy of DM Sans, maintaining a consistent serif voice at moderate sizes. Released under the SIL Open Font License, it covers a Latin Extended glyph set and includes standard and discretionary ligatures, fractions, ordinals, and superscripts.`,
  familyFaces: ["DM Sans", "DM Serif Display"],
  fontFile: "/assets/fonts/dm-serif-text/DMSerifText-Regular.woff2",
  features: [
    standardLigatures(["ff", "fi", "fl"]),
    {
      type: "comparison", title: "Discretionary Ligatures", code: "font-feature-settings: 'dlig';",
      before: { features: { dlig: 0 } }, after: { features: { dlig: 1 } }, examples: ["fb", "fh", "fj", "fk"]
    },
    {
      type: "figures", title: "Figures",
      examples: [
        { text: "1234567890", label: "Proportional Lining (default)", options: { features: "normal" } },
        { text: "1/2 3/4", label: "Fractions: 'frac'", options: { features: { frac: 1 } } },
        { text: "1234", reference: "H", label: "Superscripts: 'sups'", options: { features: { sups: 1 } } }
      ]
    },
    ordinals(["3a", "4o"])
  ]
};

export default typeface;
