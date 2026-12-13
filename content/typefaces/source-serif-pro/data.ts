import { weights } from "@/content/weights";
import { ordinals, standardLigatures } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "source-serif-pro",
  name: "Source Serif Pro",
  dateAdded: "2018-10-15",
  category: "Serif",
  styles: "Variable",
  glyphCount: 1464,
  italic: true,
  smallcap: true,
  weights: weights(200, 300, 400, 500, 600, 700, 800, 900),
  latestRelease: {
    version: "v4.005R",
    date: "20 Jan 2023"
  },
  projectUrl: "https://github.com/adobe-fonts/source-serif-pro",
  gFontsUrl: "https://fonts.google.com/specimen/Source+Serif+4",
  creator: {
    name: "Frank Grießhammer",
    url: "http://www.frgr.de"
  },
  summary: "Source Serif Pro is Frank Grießhammer’s Fournier-inspired serif for Adobe, with optical sizes and cursive italics for books, articles, and editorial layouts.",
  description: `Frank Grießhammer drew Source Serif Pro at Adobe as a companion to Paul D. Hunt’s Source Sans Pro. He looked to the eighteenth-century French types of Pierre-Simon Fournier for the proportions and detail of the serif, bringing a different historical influence to the Source family.

The lowercase <em>e</em> has a small eye above a wide opening, and the <em>g</em> has a compact upper bowl and a broad lower loop. The short, bracketed serifs curve gradually into the stems. Together these details give a paragraph a fairly even color, with little interruption from the ends of the strokes.

Optical sizing changes the balance considerably. In the caption drawing, the letters spread out and the serifs grow heavier. At display sizes the strokes become finer at the joins, and the curved tail of the <em>Q</em> makes a much lighter mark below the line.

The range suits an illustrated essay where the same page carries a title, several paragraphs, and small captions. Cursive italics distinguish titles of works in the text, while proportional oldstyle figures let dates sit among the lowercase. Source Sans Pro provides a related face for navigation and labels.`,
  familyFaces: [
    "Source Code Pro",
    "Source Sans Pro"
  ],
  fontFile: "/assets/fonts/source-serif-pro/SourceSerifVariable-Roman.ttf.woff2",
  features: [
    standardLigatures(["ff", "ffi", "fi", "fl", "ffl"], { contextual: true }),
    {
      type: "figures",
      title: "Figures",
      options: { direction: "auto" },
      examples: [
        { text: "1234567890", label: "Tabular Lining (default)", options: { features: "normal" } },
        {
          text: "1234567890",
          label: "Proportional Lining: 'lnum', 'pnum'",
          options: { features: { lnum: 1, pnum: 1 } }
        },
        { text: "1234567890", label: "Tabular Oldstyle: 'onum'", options: { features: { onum: 1 } } },
        {
          text: "1234567890",
          label: "Proportional Oldstyle: 'onum', 'pnum'",
          options: { features: { onum: 1, pnum: 1 } }
        },
        { text: "1/2 3/4", label: "Fractions: 'frac'", options: { features: { frac: 1 } } },
        { text: "0", label: "Slashed Zero: 'zero'", options: { features: { zero: 1 } } },
        { text: "123", label: "Numerators: 'numr'", reference: "H", options: { features: { numr: 1 } } },
        { text: "123", label: "Denominators: 'dnom'", reference: "H", options: { features: { dnom: 1 } } },
        { text: "123", label: "Subscripts: 'subs'", reference: "H", options: { features: { subs: 1 } } },
        { text: "123", label: "Scientific Inferiors: 'sinf'", reference: "H", options: { features: { sinf: 1 } } },
        { text: "123", label: "Superscripts: 'sups'", reference: "H", options: { features: { sups: 1 } } }
      ]
    },
    ordinals(["1st", "3a"]),
    {
      type: "comparison",
      title: "Stylistic Sets",
      code: "font-feature-settings: 'ss--';",
      examples: [
        { text: "юѝ", label: "'ss01'", before: { features: { ss01: 0 } }, after: { features: { ss01: 1 } } },
        { text: "б", label: "'ss02'", before: { features: { ss02: 0 } }, after: { features: { ss02: 1 } } },
        {
          text: "&",
          label: "'ss03' · Italic",
          before: { italic: true, features: { ss03: 0 } },
          after: { features: { ss03: 1 }, italic: true }
        }
      ]
    },
    {
      type: "comparison",
      title: "Case Sensitive Forms",
      code: "font-feature-settings: 'case';",
      before: { features: { case: 0 } },
      after: { features: { case: 1 } },
      examples: ["0123", "89()", "-@[]"]
    }
  ],
};

export default typeface;
