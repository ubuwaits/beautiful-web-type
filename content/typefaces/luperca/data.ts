import { weights } from "@/content/weights";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "luperca",
  name: "Luperca",
  dateAdded: "2026-11-02T21:22:39+01:00",
  category: "Display",
  styles: "Variable",
  glyphCount: 337,
  weights: weights(400),
  latestRelease: { version: "v1.000", date: "17 Dec 2025" },
  projectUrl: "https://www.tunera.xyz/fonts/luperca/",
  creator: { name: "Ariel Martín Pérez", url: "https://tainome.com/" },
  summary: "Luperca is Ariel Martín Pérez’s all-caps display face, mixing Roman inscriptional proportions with calligraphic details and optical sizes for large titles.",
  description: `Ariel Martín Pérez first drew Luperca for an issue of the French magazine <em>Cercle</em> devoted to mythology. Published by Tunera Type Foundry, the all-capital design takes its name from the she-wolf in the story of Romulus and Remus.

The proportions come from Roman inscriptions. A wide, nearly circular <em>O</em> sits alongside a narrow <em>E</em>, and the diagonal strokes of the <em>M</em> meet at the baseline. Pérez takes more freedom with the tails. The leg of the <em>R</em> dips below the line, and the long curve of the <em>Q</em> can extend beneath the following letter.

Luperca has one weight and a variable optical size. At larger settings the fine strokes grow more delicate and the ends of the strokes sharpen. Contextual alternates adjust combinations such as <em>RA</em>, while discretionary ligatures offer special drawings for pairs including <em>QU</em> and <em>ST</em>.

A book cover or exhibition title gives those extended strokes space to show. In a stacked title, check the line below a <em>Q</em> before tightening the leading. The fourth stylistic set offers a second drawing of the letter.`,
  fontFile: "/assets/fonts/luperca/Luperca.woff2",
  features: [
    { type: "axis", title: "Optical Size", axis: "opsz", text: "ROMAN", values: [12, 30, 42, 60, 90] },
    {
      type: "comparison", title: "Discretionary Ligatures", code: "font-feature-settings: 'dlig';",
      before: { features: { dlig: 0 } }, after: { features: { dlig: 1 } }, examples: ["AA", "CAS", "CO", "LAS", "QU", "ST"]
    },
    {
      type: "comparison", title: "Contextual Alternates", code: "font-feature-settings: 'calt';",
      before: { features: { calt: 0 } }, after: { features: { calt: 1 } }, examples: ["RA", "AR", "KAR"]
    },
    {
      type: "comparison", title: "Stylistic Sets", code: "font-feature-settings: 'ss--';",
      examples: [
        { text: "A", label: "'ss01'", before: { features: { ss01: 0 } }, after: { features: { ss01: 1 } } },
        { text: "AJN", label: "'ss02'", before: { features: { ss02: 0 } }, after: { features: { ss02: 1 } } },
        { text: "FLT", label: "'ss03'", before: { features: { ss03: 0 } }, after: { features: { ss03: 1 } } },
        { text: "Q", label: "'ss04'", before: { features: { ss04: 0 } }, after: { features: { ss04: 1 } } },
        { text: "L", label: "'ss05'", before: { features: { ss05: 0 } }, after: { features: { ss05: 1 } } },
        { text: "Y", label: "'ss06'", before: { features: { ss06: 0 } }, after: { features: { ss06: 1 } } }
      ]
    }
  ]
};

export default typeface;
