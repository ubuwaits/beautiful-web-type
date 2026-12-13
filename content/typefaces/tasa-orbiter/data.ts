import { weights } from "@/content/weights";
import { ordinals } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "tasa-orbiter",
  name: "TASA Orbiter",
  dateAdded: "2023-10-22",
  category: "Sans-Serif",
  styles: "Variable",
  glyphCount: 698,
  weights: weights(400, 500, { weight: 600, name: "SemiBold" }, 700, { weight: 800, name: "Extra-Bold" }),
  latestRelease: {
    version: "v2.012",
    date: "16 Oct 2025"
  },
  projectUrl: "https://github.com/localremotetw/TASA-Typeface-Collection",
  creator: {
    name: "Local Remote",
    url: "https://localremote.co"
  },
  summary: "TASA Orbiter is a sans serif developed for the Taiwan Space Agency, with open counters and elliptical curves for interfaces, technical text, and identities.",
  description: `Local Remote designed TASA Orbiter and TASA Explorer as part of a new identity for the Taiwan Space Agency. The studio drew on Futura and the neo-grotesque tradition for the pair. Orbiter handles the everyday text that accompanies Explorer’s more distinctive display lettering.

The round letters follow a slight oval, with nearly straight sides on the capital <em>O</em>. The <em>Q</em> is particularly easy to recognize. Its short horizontal tail sits below the bowl like a small underline. The square dot of the lowercase <em>i</em> and the rectangular period repeat the flat cuts at the ends of the strokes.

The variable font spans Regular to ExtraBold. A stylistic set changes the lowercase <em>i</em> and <em>l</em>, capital <em>I</em>, and zero together. There’s also a separate slashed zero for settings where numbers and letters appear side by side.

Those options make Orbiter a useful choice for a diagram with many short labels or a technical report full of model numbers. In a presentation, the heavier weights can pick out a measurement while Regular carries the units and explanatory text.`,
  fontFile: "/assets/fonts/tasa-orbiter/TASAOrbiter[wght].woff2",
  features: [
    {
      type: "figures",
      title: "Figures",
      options: { direction: "auto" },
      examples: [
        { text: "1234567890", label: "Proportional Lining (default)", options: { features: "normal" } },
        { text: "1/2 3/4", label: "Fractions: 'frac'", options: { features: { frac: 1 } } },
        { text: "0", label: "Slashed Zero: 'zero'", options: { features: { zero: 1 } } },
        { text: "123", label: "Numerators: 'numr'", reference: "H", options: { features: { numr: 1 } } },
        { text: "123", label: "Denominators: 'dnom'", reference: "H", options: { features: { dnom: 1 } } },
        { text: "123", label: "Subscripts: 'subs'", reference: "H", options: { features: { subs: 1 } } },
        { text: "123", label: "Scientific Inferiors: 'sinf'", reference: "H", options: { features: { sinf: 1 } } },
        { text: "123", label: "Superscripts: 'sups'", reference: "H", options: { features: { sups: 1 } } }
      ]
    },
    ordinals(["3a", "4o"]),
    {
      type: "comparison",
      title: "Stylistic Sets",
      code: "font-feature-settings: 'ss--';",
      before: { features: { ss01: 0 } },
      after: { features: { ss01: 1 } },
      examples: [{ text: "il0I", label: "'ss01'" }]
    },
    {
      type: "comparison",
      title: "Case Sensitive Forms",
      code: "font-feature-settings: 'case';",
      before: { features: { case: 0 } },
      after: { features: { case: 1 } },
      examples: ["@()[", "]{}", "(A)"]
    }
  ],
};

export default typeface;
