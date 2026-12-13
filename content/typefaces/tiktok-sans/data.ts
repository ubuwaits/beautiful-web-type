import { weights } from "@/content/weights";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "tiktok-sans",
  name: "TikTok Sans",
  dateAdded: "2026-10-31T21:29:01+01:00",
  category: "Sans-Serif",
  styles: "Variable",
  glyphCount: 1181,
  weights: weights(300, 400, 500, 600, 700, 800, 900),
  latestRelease: { version: "v4.000", date: "9 Jul 2025" },
  projectUrl: "https://github.com/tiktok/TikTokSans",
  gFontsUrl: "https://fonts.google.com/specimen/TikTok+Sans",
  creator: { name: "Grilli Type, Contrast Foundry & Type Network", url: "https://github.com/tiktok/TikTokSans#credits--acknowledgements" },
  summary: "TikTok Sans is a variable sans serif developed for text over moving video, with open apertures and distinct characters for captions and compact interfaces.",
  description: `TikTok introduced TikTok Sans in 2023 for an interface where the background can change with every frame. Grilli Type worked with TikTok on the original design, with Contrast Foundry and Type Network also contributing to the wider family.

The lowercase is tall in relation to the capitals. The wide opening of the <em>c</em> and the clear space above the crossbar of the <em>e</em> help keep similar shapes distinct in a short caption. The long diagonal of the capital <em>Q</em> cuts through the bowl and extends beyond it.

Alongside weight, TikTok Sans offers controls for width, slant, and optical size. A narrower setting can keep a speaker’s name on one line. The slant axis adds up to six degrees of lean, and the optical-size axis adjusts the drawing for sizes from 12 to 36.

For subtitles, it’s worth checking a full line against both light and dark frames, especially where a cut falls midway through a sentence. Off video, the family’s tabular figures and alternate forms of <em>I</em>, <em>l</em>, and zero are useful for timestamps, usernames, and view counts.`,
  fontFile: "/assets/fonts/tiktok-sans/TikTokSans.woff2",
  features: [
    { type: "axis", title: "Width", axis: "wdth", text: "Shape", values: [75, 100, 150] },
    { type: "axis", title: "Slant", axis: "slnt", text: "Motion", values: [0, -3, -6] },
    { type: "axis", title: "Optical Size", axis: "opsz", text: "Optical", values: [12, 24, 36] },
    {
      type: "figures",
      title: "Figures",
      examples: [
        { text: "1234567890", label: "Proportional Lining (default)", options: { features: "normal" } },
        { text: "1234567890", label: "Tabular Lining: 'tnum'", options: { features: { tnum: 1 } } },
        { text: "1/2 3/4", label: "Fractions: 'frac'", options: { features: { frac: 1 } } },
        { text: "0", label: "Slashed Zero: 'zero'", options: { features: { zero: 1 } } },
        { text: "123", reference: "H", label: "Numerators: 'numr'", options: { features: { numr: 1 } } },
        { text: "123", reference: "H", label: "Denominators: 'dnom'", options: { features: { dnom: 1 } } },
        { text: "123", reference: "H", label: "Subscripts: 'subs'", options: { features: { subs: 1 } } },
        { text: "123", reference: "H", label: "Scientific Inferiors: 'sinf'", options: { features: { sinf: 1 } } },
        { text: "123", reference: "H", label: "Superscripts: 'sups'", options: { features: { sups: 1 } } }
      ]
    },
    {
      type: "comparison",
      title: "Stylistic Sets",
      code: "font-feature-settings: 'ss--';",
      examples: [
        { text: "ДЛФвгд", label: "'ss01' · Bulgarian Forms", after: { features: { ss01: 1 } } },
        { text: "б", label: "'ss02' · Serbian/Macedonian Forms", after: { features: { ss02: 1 } } },
        { text: "Il0", label: "'ss06' · Disambiguation Forms", after: { features: { ss06: 1 } } }
      ]
    },
    {
      type: "comparison",
      title: "Character Variants",
      code: "font-feature-settings: 'cv--';",
      examples: [
        { text: "I", label: "'cv01'", after: { features: { cv01: 1 } } },
        { text: "l", label: "'cv02'", after: { features: { cv02: 1 } } },
        { text: "0", label: "'cv03'", after: { features: { cv03: 1 } } },
        { text: "RЯя", label: "'cv04'", after: { features: { cv04: 1 } } },
        { text: "3", label: "'cv05'", after: { features: { cv05: 1 } } }
      ]
    },
    {
      type: "comparison",
      title: "Case Sensitive Forms",
      code: "font-feature-settings: 'case';",
      before: { features: { case: 0 } },
      after: { features: { case: 1 } },
      examples: ["(H)", "¿¡@", "«A»"]
    }
  ]
};

export default typeface;
