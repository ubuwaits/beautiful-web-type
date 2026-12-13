import { weights } from "@/content/weights";
import { ordinals, standardLigatures } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "zilla-slab",
  name: "Zilla Slab",
  dateAdded: "2018-10-15",
  category: "Serif",
  styles: 10,
  glyphCount: 1056,
  italic: true,
  smallcap: true,
  weights: weights(300, 400, 500, { weight: 600, name: "Semi-Bold" }, 700),
  latestRelease: {
    version: "v1.002",
    date: "23 Aug 2017"
  },
  projectUrl: "https://github.com/mozilla/zilla-slab",
  gFontsUrl: "https://fonts.google.com/specimen/Zilla+Slab",
  creator: {
    name: "Typotheque",
    url: "https://www.typotheque.com"
  },
  summary: "Zilla Slab is Typotheque’s slab serif for Mozilla, combining firm horizontal serifs with curved joins and true italics for branding and editorial typography.",
  description: `Typotheque designed Zilla Slab for Mozilla’s 2017 identity, developed with the design studio Johnson Banks. Drawing on Typotheque’s earlier Tesla, Peter Biľak and Nikola Djurek gave the lettering a close connection to Mozilla’s wordmark, with its distinctive run of punctuation in the middle of the name.

The horizontal serifs are particularly clear on the capital <em>I</em> and the lowercase <em>i</em> and <em>l</em>. At the foot of the <em>l</em>, the serif extends on both sides of the stem. The softer curves of the <em>a</em> and the single-storey <em>g</em> break up the succession of straight strokes.

Zilla Slab comes in five weights from Light to Bold, each with a true italic. The italic introduces a more cursive rhythm while retaining the broad feet of the upright. Oldstyle figures are the default, with lining and tabular alternatives for headings and numerical comparisons.

The slabs give short statements a strong outline, particularly in Bold against a solid background. For an article or a campaign page, Regular and Light carry that character into introductions and quotations, where the italic can emphasize a few words without adding weight.`,
  fontFile: "/assets/fonts/zilla-slab/ZillaSlab-Regular.woff2",
  features: [
    standardLigatures(["ff", "ffi", "ffl", "fi", "fl"], { contextual: true }),
    {
      type: "figures",
      title: "Figures",
      options: { direction: "auto" },
      examples: [
        {
          text: "1234567890",
          label: "Proportional Oldstyle (default)",
          reference: "H",
          options: { features: "normal" }
        },
        {
          text: "1234567890",
          label: "Proportional Lining: 'lnum'",
          reference: "H",
          options: { features: { lnum: 1 } }
        },
        {
          text: "1234567890",
          label: "Tabular Lining: 'lnum', 'tnum'",
          reference: "H",
          options: { features: { lnum: 1, tnum: 1 } }
        },
        {
          text: "1234567890",
          label: "Tabular Oldstyle: 'onum', 'tnum'",
          reference: "H",
          options: { features: { onum: 1, tnum: 1 } }
        },
        { text: "1/2 3/4", label: "Fractions: 'frac'", options: { features: { frac: 1 } } },
        { text: "0", label: "Slashed Zero: 'zero'", reference: "H", options: { features: { zero: 1 } } },
        { text: "123", label: "Numerators: 'numr'", reference: "H", options: { features: { numr: 1 } } },
        { text: "123", label: "Denominators: 'dnom'", reference: "H", options: { features: { dnom: 1 } } },
        { text: "123", label: "Scientific Inferiors: 'sinf'", reference: "H", options: { features: { sinf: 1 } } },
        { text: "123", label: "Superscripts: 'sups'", reference: "H", options: { features: { sups: 1 } } }
      ]
    },
    ordinals(["1st", "3a"]),
    {
      type: "comparison",
      title: "Case Sensitive Forms",
      code: "font-feature-settings: 'case';",
      before: { features: { case: 0 } },
      after: { features: { case: 1 } },
      examples: ["h‰‹›€h"]
    }
  ],
};

export default typeface;
