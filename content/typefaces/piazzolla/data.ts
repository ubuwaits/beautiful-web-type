import { weights } from "@/content/weights";
import { ordinals, standardLigatures } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "piazzolla",
  name: "Piazzolla",
  dateAdded: "2026-11-02T21:58:42+01:00",
  category: "Serif",
  styles: "Variable",
  glyphCount: 2328,
  italic: true,
  smallcap: true,
  weights: weights(100, 200, 300, 400, 500, 600, 700, 800, 900),
  latestRelease: { version: "v2.005", date: "13 Jan 2022" },
  projectUrl: "https://github.com/huertatipografica/piazzolla",
  gFontsUrl: "https://fonts.google.com/specimen/Piazzolla",
  creator: { name: "Juan Pablo del Peral", url: "https://www.huertatipografica.com/" },
  summary: "Piazzolla is Juan Pablo del Peral’s variable editorial serif, with weight and optical-size axes, small capitals, and true italics for reading and display.",
  description: `Juan Pablo del Peral named Piazzolla after the Argentine composer Ástor Piazzolla. Released through Huerta Tipográfica in 2020, the family brings together a text serif, a display design, and the smaller styles needed for notes and captions in a scholarly edition.

There’s a slight angle to the way the curves widen, as if drawn with a broad pen. The lower bowl of the <em>a</em> comes to a point on the left, while the bottom loop of the <em>g</em> is almost rectangular. A long, straight foot on the <em>f</em> contrasts with the fine curve at the top.

The optical-size axis runs from 8 to 30. At the small end, wide spacing and substantial serifs help separate the letters of a footnote. At larger sizes the joins become finer and the spacing closer. Both roman and italic cover nine named weights from Thin to Black.

Piazzolla is particularly well equipped for pages with several kinds of reference material. Small capitals can distinguish speakers in a play, oldstyle figures keep dates discreet in prose, and tabular figures align entries in a chronology.`,
  fontFile: "/assets/fonts/piazzolla/glyphs-regular.woff2",
  glyphSource: "/assets/fonts/piazzolla/Piazzolla.woff2",
  features: [
    { type: "axis", title: "Optical Size", axis: "opsz", text: "Optical", values: [8, 18, 30] },
    {
      type: "comparison", title: "Small Capitals", code: "font-feature-settings: 'smcp';",
      before: { features: { smcp: 0 } }, after: { features: { smcp: 1 } }, examples: ["Abcde"]
    },
    standardLigatures(["fi", "fl", "λλ"]),
    {
      type: "figures", title: "Figures",
      examples: [
        { text: "1234567890", label: "Proportional Lining (default)", options: { features: "normal" } },
        { text: "1234567890", label: "Tabular Lining: 'tnum'", options: { features: { tnum: 1 } } },
        { text: "1234567890", label: "Proportional Oldstyle: 'onum'", options: { features: { onum: 1 } } },
        { text: "1234567890", label: "Tabular Oldstyle: 'onum', 'tnum'", options: { features: { onum: 1, tnum: 1 } } },
        { text: "1/2 3/4", label: "Fractions: 'frac'", options: { features: { frac: 1 } } },
        { text: "123", reference: "H", label: "Numerators: 'numr'", options: { features: { numr: 1 } } },
        { text: "123", reference: "H", label: "Denominators: 'dnom'", options: { features: { dnom: 1 } } },
        { text: "123", reference: "H", label: "Subscripts: 'subs'", options: { features: { subs: 1 } } },
        { text: "123", reference: "H", label: "Scientific Inferiors: 'sinf'", options: { features: { sinf: 1 } } },
        { text: "123", reference: "H", label: "Superscripts: 'sups'", options: { features: { sups: 1 } } }
      ]
    },
    ordinals(["1st", "3a"]),
    {
      type: "comparison", title: "Stylistic Sets", code: "font-feature-settings: 'ss--';",
      examples: [
        { text: "XIV", label: "'ss01' · Roman numerals", before: { features: { ss01: 0 } }, after: { features: { ss01: 1 } } },
        { text: "->", label: "'ss02' · Arrows", before: { features: { ss02: 0 } }, after: { features: { ss02: 1 } } },
        { text: "ᾼ", label: "'ss03'", before: { features: { ss03: 0 } }, after: { features: { ss03: 1 } } },
        { text: "ᾳ", label: "'ss04' · Small caps", before: { features: { smcp: 1, ss04: 0 } }, after: { features: { smcp: 1, ss04: 1 } } }
      ]
    }
  ]
};

export default typeface;
