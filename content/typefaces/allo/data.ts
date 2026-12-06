import { weights } from "@/content/weights";
import { standardLigatures } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "allo",
  name: "Allo",
  dateAdded: "2026-11-16T16:14:40+01:00",
  category: "Sans-Serif",
  styles: "Variable",
  glyphCount: 734,
  italic: true,
  weights: weights(100, 200, 300, 400, 500, 600, 700, 800, 900),
  latestRelease: { version: "1.0.3", date: "18 Nov 2026" },
  projectUrl: "https://allo.joshpuckett.me/",
  creator: { name: "Josh Puckett", url: "https://joshpuckett.me/" },
  summary: "Allo is Josh Puckett’s rounded sans serif for screens, with adjustable roundness, optical sizing, and drawn obliques from Thin to Black.",
  description: `Designed by Josh Puckett and released in 2026 under the SIL Open Font License, Allo is a rounded sans-serif built specifically for screens and interfaces. Starting from Rasmus Andersson’s Inter 4.2, Puckett redrew every glyph and reworked the spacing and kerning, paying homage to the soft forms of Seb McLauchlan’s Honk Sans. Aiming to feel warm without turning cute and clear without going cold, it offers an approachable, open-source alternative to neutral grotesques and proprietary rounded system fonts like SF Pro Rounded.

Allo retains Inter’s familiar x-height and line metrics while setting slightly narrower, anchoring its friendly voice in reliable screen proportions. Open apertures in letters like <em>c</em> and <em>e</em> keep lowercase strings airy and readable across dense copy. Automatic optical sizing adjusts letterform construction and spacing across the scale—adding breathing room between letters at small text sizes while tightening the fit for larger display settings.

Its signature feature is a continuous roundness axis (<code>ROND</code>) alongside weight and optical size, shifting smoothly from Sharp through Friendly to fully Round. At zero, terminals, the apex of <em>A</em>, and even dots and comma heads are cut crisp and square; dialed upward, corners soften and upright stems take on nearly semicircular ends. The upright spans nine weights from Thin to Black, paired with separately drawn obliques at every named weight rather than mechanically slanted outlines.

Allo excels in product interfaces, SaaS branding, and documentation where compact UI copy and expressive display headlines share a single typographic voice. Text cuts keep short labels and instructions steady, while heavier weights and higher roundness give headings a distinct profile. Engineered for practical interface work, it includes tabular figures for aligned data, a single-storey <em>a</em>, open <em>4</em>, <em>6</em>, and <em>9</em> alternates, disambiguation glyphs—including a footed <em>1</em>, slashed <em>0</em>, serifed <em>I</em>, and tailed <em>l</em>—and coverage for more than 70 languages.`,
  fontFile: "/assets/fonts/allo/AlloVariable.woff2",
  features: [
    { type: "axis", title: "Optical Size", axis: "opsz", text: "Allo", values: [9, 14, 32] },
    { type: "axis", title: "Roundness", axis: "ROND", text: "Allo", values: [0, 50, 100] },
    {
      type: "figures", title: "Figures",
      examples: [
        { text: "1234567890", label: "Proportional (default)" },
        { text: "1234567890", label: "Tabular: 'tnum'", options: { features: { tnum: 1 } } },
        { text: "1/2 3/4", label: "Fractions: 'frac'", options: { features: { frac: 1 } } },
        { text: "0", label: "Slashed Zero: 'zero'", options: { features: { zero: 1 } } }
      ]
    },
    {
      type: "comparison", title: "Stylistic Sets", code: "font-feature-settings: 'ss--';",
      before: { features: "normal" },
      examples: [
        { text: "a", label: "'ss01'", after: { features: { ss01: 1 } } },
        { text: "Il10", label: "'ss02'", after: { features: { ss02: 1 } } },
        { text: "469", label: "'ss03'", after: { features: { ss03: 1 } } }
      ]
    },
    {
      type: "comparison", title: "Contextual Alternates", code: "font-feature-settings: 'calt';",
      before: { features: { calt: 0 } }, after: { features: { calt: 1 } },
      examples: ["->", "<-", "[ABC]"]
    },
    standardLigatures(["tt", "ff", "tf", "ft"])
  ]
};

export default typeface;
