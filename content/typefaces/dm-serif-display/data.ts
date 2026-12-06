import { weights } from "@/content/weights";
import { ordinals, standardLigatures } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "dm-serif-display",
  name: "DM Serif Display",
  dateAdded: "2026-11-03T10:03:53+01:00",
  category: "Display",
  styles: 2,
  glyphCount: 355,
  italic: true,
  weights: weights(400),
  latestRelease: { version: "v5.200", date: "16 Oct 2019" },
  projectUrl: "https://github.com/googlefonts/dm-fonts",
  gFontsUrl: "https://fonts.google.com/specimen/DM+Serif+Display",
  creator: { name: "Colophon Foundry", url: "https://github.com/googlefonts/dm-fonts" },
  summary: "DM Serif Display is a high-contrast serif by Colophon Foundry, with fine hairlines and flowing italics for editorial mastheads, posters, and web headings.",
  description: `Commissioned for DeepMind under the creative direction of MultiAdaptor and developed by London’s Colophon Foundry, DM Serif Display is a high-contrast transitional serif released through Google Fonts in 2019. Starting from the Latin portion of Frank Grießhammer’s Source Serif Pro—a face rooted in the eighteenth-century types of Pierre-Simon Fournier—Colophon reworked its bookish skeleton for large headlines and super-sized poster settings.

Sharp stroke modulation pits heavy vertical stems against fine hairlines and crossbars, giving large text immediate graphic punch. Delicate, bracketed serifs establish a firm baseline, while rounded terminals on letters like <em>c</em>, <em>f</em>, and <em>r</em> temper the upright structure. Close spacing pulls short titles into a dense, confident rhythm where delicate joins and thick-to-thin transitions come clearly into focus as scale increases.

Rather than stretching across a wide weight range, DM Serif Display stays focused as a static single-weight pair: Regular and a lively companion Italic. That italic provides a distinct second voice within a headline, introducing cursive letterforms, single-storey constructions, and flowing strokes instead of a mechanical slant. Tuned strictly for scale, its fine hairlines make no compromise for body copy, handing smaller sizes off to its sibling cut.

DM Serif Display excels on editorial mastheads, hero web headings, book jackets, packaging, and exhibition graphics. Within the DeepMind suite, it anchors the display tier above DM Serif Text for smaller passages and pairs naturally with DM Sans for interfaces and supporting text. Released under the SIL Open Font License, it covers a Latin Extended glyph set and includes standard and discretionary ligatures, fractions, ordinals, and superscripts.`,
  familyFaces: ["DM Sans", "DM Serif Text"],
  fontFile: "/assets/fonts/dm-serif-display/DMSerifDisplay-Regular.woff2",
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
