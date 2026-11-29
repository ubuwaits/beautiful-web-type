import { weights } from "@/content/weights";
import { ordinals, standardLigatures } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "lora",
  name: "Lora",
  dateAdded: "2018-10-15",
  category: "Serif",
  styles: "Variable",
  glyphCount: 892,
  italic: true,
  weights: weights(400, 500, 600, 700),
  latestRelease: {
    version: "v.3021",
    date: "22 Oct 2025"
  },
  projectUrl: "https://github.com/cyrealtype/Lora-Cyrillic",
  gFontsUrl: "https://fonts.google.com/specimen/Lora",
  creator: {
    name: "Cyreal",
    url: "http://www.cyreal.org"
  },
  summary: "Lora is Cyreal’s calligraphic serif, combining brushed curves, firm serifs, and lively italics for articles, reflective prose, and long-form web reading.",
  description: `Lora was drawn to inhabit that quiet intersection where the fluid stroke of the brush meets the architectural discipline of the punchcutter. Conceived by Olga Karpushina and developed alongside Alexei Vanyashin through the Cyreal foundry, the face emerged neither as an archaeological replica of eighteenth-century transitional models nor as an exercise in cold screen engineering. Instead, it was crafted to serve the unhurried cadence of modern storytelling and reflective prose. Its calligraphic details give extended text a more informal texture than a strictly geometric or transitional serif.

The anatomy of the letterform is animated by a contrast: the organic warmth of brushed curves balanced against the crisp, driving horizontal footing of its serifs. Karpushina endowed the strokes with a moderate, supple contrast, allowing stems to swell and taper with the living breath of the hand. Terminals on letters such as <em>c</em>, <em>r</em>, and <em>f</em> curve with a distinct, chirographic inflection, arriving like poised droplets of ink rather than mechanically sheared boundaries. Counters are broad and hospitable, welcoming ambient light deep into the interior of each character, while a generous x-height ensures that the word-silhouette remains intact across low-resolution displays. Along the running measure, Lora weaves a warm, harmonious grey that avoids the blinding dazzle of the Didones, settling instead into an unhurried, rhythmic cadence.

Lora’s italic makes its calligraphic influences more visible. The cursive hand has fluid loops, asymmetrical entries, and lively exits that provide a distinct contrast alongside the upright text. Supported by native fluency across both Latin and Cyrillic scripts and matured into a responsive variable architecture, the family avoids the sterile uniformity of modern corporate types.`,
  fontFile: "/assets/fonts/lora/Lora-VF.woff2",
  features: [
    standardLigatures(["fi", "fl"], { contextual: true }),
    {
      type: "comparison",
      title: "Contextual Alternates",
      code: "font-feature-settings: 'calt';",
      before: { features: { calt: 0 } },
      after: { features: { calt: 1 } },
      examples: ["12:34"]
    },
    {
      type: "figures",
      title: "Figures",
      options: { direction: "auto" },
      examples: [
        { text: "1234567890", label: "Proportional Lining (default)", options: { features: "normal" } },
        { text: "1/2 3/4", label: "Fractions: 'frac'", options: { features: { frac: 1 } } },
        { text: "123", label: "Superscripts: 'sups'", reference: "H", options: { features: { sups: 1 } } }
      ]
    },
    ordinals(["3a", "4o", "No."]),
    {
      type: "comparison",
      title: "Case Sensitive Forms",
      code: "font-feature-settings: 'case';",
      before: { features: { case: 0 } },
      after: { features: { case: 1 } },
      examples: [":"]
    }
  ],
};

export default typeface;
