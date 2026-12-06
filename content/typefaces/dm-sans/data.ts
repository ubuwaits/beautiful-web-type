import { weights } from "@/content/weights";
import { ordinals, standardLigatures } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "dm-sans",
  name: "DM Sans",
  dateAdded: "2026-11-03T10:03:53+01:00",
  category: "Sans-Serif",
  styles: "Variable",
  glyphCount: 486,
  italic: true,
  weights: weights(100, 200, 300, 400, 500, 600, 700, 800, 900, { weight: 1000, name: "Extra Black" }),
  latestRelease: { version: "v4.004", date: "14 Jun 2023" },
  projectUrl: "https://github.com/googlefonts/dm-fonts",
  gFontsUrl: "https://fonts.google.com/specimen/DM+Sans",
  creator: { name: "Colophon Foundry", url: "https://github.com/googlefonts/dm-fonts" },
  summary: "DM Sans is Colophon Foundry’s geometric sans serif for interfaces and smaller text, with variable weight, optical size, italics, and eight stylistic sets.",
  description: `Commissioned for DeepMind under the creative direction of MultiAdaptor and developed by London’s Colophon Foundry, DM Sans is a low-contrast geometric sans-serif released through Google Fonts in 2019. Starting from the Latin glyph set of Jonny Pinhorn’s Poppins for Indian Type Foundry, Colophon relaxed its compass-drawn geometry to build a legible reading face for small text and digital interfaces. A May 2023 update expanded it into a variable system built to handle everything from compact software controls to large headings.

DM Sans pairs the circular bowls and even strokes of the geometric tradition with subtle optical adjustments for screens. A pronounced x-height gives lowercase letters strong presence inside buttons, cards, and data tables, while relatively open apertures in <em>c</em> and <em>e</em> keep small text airy. Refined stroke junctions distribute weight evenly across curves and stems, producing a calm, steady texture across running copy.

Its standout capability is a wide variable weight range—from Thin (100) to ExtraBlack (1000), with matching italics—paired with an optical-size axis (<code>opsz</code> 9–40). Smaller optical settings loosen spacing for legibility, while larger settings tighten the fit and sharpen contrast for display use. Stylistic sets add fine control without shifting the family’s voice, offering alternates for <em>a</em>, <em>g</em>, <em>u</em>, <em>y</em>, and <em>Q</em>, plus alternate figures, punctuation, and arrows.

DM Sans excels in product design systems, dashboards, app interfaces, responsive navigation, and supporting text. It handles multi-level hierarchies alone and pairs effortlessly within the DeepMind suite alongside DM Serif Display, DM Serif Text, and fixed-pitch DM Mono. Released under the SIL Open Font License with Latin Extended support, it brings reliable geometric clarity to hundreds of languages.`,
  familyFaces: ["DM Serif Display", "DM Serif Text"],
  fontFile: "/assets/fonts/dm-sans/DMSans.woff2",
  features: [
    { type: "axis", title: "Optical Size", axis: "opsz", text: "Optical", values: [9, 24, 40] },
    standardLigatures(["fi", "fl"]),
    {
      type: "figures", title: "Figures",
      examples: [
        { text: "1234567890", label: "Proportional Lining (default)", options: { features: "normal" } },
        { text: "1/2 3/4", label: "Fractions: 'frac'", options: { features: { frac: 1 } } },
        { text: "123", reference: "H", label: "Numerators: 'numr'", options: { features: { numr: 1 } } },
        { text: "123", reference: "H", label: "Denominators: 'dnom'", options: { features: { dnom: 1 } } },
        { text: "123", reference: "H", label: "Superscripts: 'sups'", options: { features: { sups: 1 } } }
      ]
    },
    ordinals(["3a", "4o"]),
    {
      type: "comparison", title: "Stylistic Sets", code: "font-feature-settings: 'ss--';",
      before: { features: "normal" },
      examples: [
        { text: "‘¿?’", label: "'ss01'", after: { features: { ss01: 1 } } },
        { text: "a", label: "'ss02'", after: { features: { ss02: 1 } } },
        { text: "g", label: "'ss03'", after: { features: { ss03: 1 } } },
        { text: "u", label: "'ss04'", after: { features: { ss04: 1 } } },
        { text: "y", label: "'ss05'", after: { features: { ss05: 1 } } },
        { text: "Q", label: "'ss06'", after: { features: { ss06: 1 } } },
        { text: "13469", label: "'ss07'", after: { features: { ss07: 1 } } },
        { text: "↑→↓", label: "'ss08'", after: { features: { ss08: 1 } } }
      ]
    },
    {
      type: "comparison", title: "Case Sensitive Forms", code: "font-feature-settings: 'case';",
      before: { features: { case: 0 } }, after: { features: { case: 1 } }, examples: ["(H)", "¿¡"]
    }
  ]
};

export default typeface;
