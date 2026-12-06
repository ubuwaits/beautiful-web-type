import { weights } from "@/content/weights";
import { ordinals, standardLigatures } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "alegreya",
  name: "Alegreya",
  dateAdded: "2018-10-15",
  category: "Serif",
  styles: 10,
  glyphCount: 2172,
  italic: true,
  smallcap: true,
  weights: weights(400, 500, 700, { weight: 800, name: "Extra-Bold" }, 900),
  latestRelease: {
    version: "v2.009",
    date: "8 Jan 2021"
  },
  projectUrl: "https://github.com/huertatipografica/Alegreya",
  gFontsUrl: "https://fonts.google.com/specimen/Alegreya",
  creator: {
    name: "Huerta Tipográfica",
    url: "https://huertatipografica.com/en"
  },
  summary: "Alegreya is a calligraphic serif by Juan Pablo del Peral for literary reading, with lively italics, small capitals, and a varied rhythm in long passages.",
  description: `Designed by Argentine type designer Juan Pablo del Peral for Huerta Tipográfica, Alegreya is an open-source serif created specifically for literature and long-form reading. Recognized at ATypI’s Letter.2 competition, the family draws on the humanist lineage of Renaissance Venetian and sixteenth-century French book printing. Rather than adopting the strict symmetry of modern serifs, del Peral built it to carry a lively, calligraphic cadence across the page.

Shaped by the movement of a broad-edged pen, Alegreya favors organic asymmetry and modulated strokes over rigid geometry. Generous, open counters keep lowercase letters light and legible, while crisp, angled, lightly faceted serifs ground characters along the baseline without weighing down the line. In running text, these varied proportions create a warm, even color and a natural horizontal rhythm that holds up across extended reading.

Its standout feature is a lively cursive italic that acts as a true counterpoint to the roman. Drawn at a steeper incline with pronounced calligraphic joins, it offers unmistakable contrast for emphasis, dialogue, and citations. Across its weight spectrum—spanning Regular to Black as a variable family—the design retains that hand-drawn energy, transitioning smoothly from composed body text to expressive display headlines.

Alegreya excels in novels, literary journals, essays, and editorial websites that need strong character alongside sustained readability. Its lighter weights handle dense copy comfortably, heavier weights anchor titles and pull quotes, and it pairs effortlessly with its sans-serif counterpart, Alegreya Sans. Equipped with true small capitals, ligatures, proportional oldstyle figures, and broad multilingual coverage across Latin, Cyrillic, and Greek scripts, it brings traditional book typography to an open-source release.`,
  familyFaces: [
    "Alegreya Sans"
  ],
  fontFile: "/assets/fonts/alegreya/Alegreya-Regular.woff2",
  features: [
    standardLigatures(["ff", "ffi", "ffl", "fi", "Th"], { contextual: true }),
    {
      type: "comparison",
      title: "Discretionary Ligatures",
      code: "font-feature-settings: 'dlig';",
      before: { features: { dlig: 0 } },
      after: { features: { dlig: 1 } },
      examples: ["ch", "ct", "st"]
    },
    {
      type: "figures",
      title: "Figures",
      options: { direction: "auto" },
      examples: [
        { text: "1234567890", label: "Proportional Oldstyle (default)", options: { features: "normal" } },
        { text: "1234567890", label: "Proportional Lining: 'lnum'", options: { features: { lnum: 1 } } },
        { text: "1234567890", label: "Tabular Lining: 'lnum', 'tnum'", options: { features: { lnum: 1, tnum: 1 } } },
        { text: "1234567890", label: "Tabular Oldstyle: 'onum', 'tnum'", options: { features: { onum: 1, tnum: 1 } } },
        { text: "1/2 3/4", label: "Fractions: 'frac'", options: { features: { frac: 1 } } },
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
        {
          text: "XVLIII",
          label: "'ss01'",
          before: { features: { ss01: 0 }, size: "compact" },
          after: { features: { ss01: 1 }, size: "compact" }
        },
        { text: "agil", label: "'ss02'", before: { features: { ss02: 0 } }, after: { features: { ss02: 1 } } },
        { text: "ht", label: "'ss03'", before: { features: { ss03: 0 } }, after: { features: { ss03: 1 } } }
      ]
    },
    {
      type: "comparison",
      title: "Case Sensitive Forms",
      code: "font-feature-settings: 'case';",
      before: { features: { case: 0 } },
      after: { features: { case: 1 } },
      examples: ["0123", "89()", "-/@["]
    },
    {
      type: "comparison",
      title: "Capital Spacing",
      code: "font-feature-settings: 'cpsp';",
      before: { features: { cpsp: 0 }, size: "compact" },
      after: { features: { cpsp: 1 }, size: "compact" },
      examples: ["HAMBURG"]
    }
  ],
};

export default typeface;
