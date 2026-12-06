import { weights } from "@/content/weights";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "commit-mono",
  name: "Commit Mono",
  dateAdded: "2026-11-04T09:47:24+01:00",
  category: "Monospaced",
  styles: "Variable",
  glyphCount: 1932,
  italic: true,
  weights: weights(200, 300, 400, 500, 600, 700),
  latestRelease: {
    version: "v1.143",
    date: "28 Dec 2023"
  },
  projectUrl: "https://github.com/eigilnikolajsen/commit-mono",
  creator: {
    name: "Eigil Nikolajsen",
    url: "https://commitmono.com/"
  },
  summary: "Commit Mono is Eigil Nikolajsen’s restrained coding typeface, with variable weights, italics, character alternatives, and optional spacing features for fixed-width text.",
  description: `Designed by Danish creative developer and designer Eigil Nikolajsen and released in 2023 under the SIL Open Font License, Commit Mono is an intentionally anonymous monospaced typeface built for reading code. Informed by Jasper Morrison and Naoto Fukasawa’s “Super Normal” design philosophy, it treats neutrality as a practical goal so the typeface never competes with syntax. Rather than chasing novelty, Nikolajsen drew from familiar, time-tested references: Franklin Gothic’s double-storey <em>g</em>, the straightforward monospaced skeleton of Letter Gothic, Fira Mono’s symbol treatment, and the understated tone of Klim Type Foundry’s Untitled Sans.

Commit Mono skips exaggerated coding-font tropes like oversized x-heights or rigid geometric construction. Low stroke contrast and open apertures keep dense blocks of code calm and readable, while lookalike characters—<em>0</em> and <em>O</em>, or <em>1</em>, <em>l</em>, and <em>I</em>—maintain crisp visual separation. Frequently used ASCII punctuation gets focused care, including tall, wide brackets, a centered asterisk, refined quotes, and a slightly exaggerated tilde that stays distinct at small sizes.

Its signature feature is Smart Kerning, which solves the uneven gaps caused by fixed-width grids. Through contextual OpenType substitutions, letters nudge left or right inside their character boxes toward narrower neighbors, tightening word rhythm while preserving strict column alignment. Spanning a variable weight range from Extra Light (200) to Bold (700) with companion slanted styles, it also supports optional cursive italics, code ligatures, connected arrows, and adjusted symbol spacing.

Commit Mono excels in code editors, IDEs, terminals, diffs, and technical documentation, and its quiet character adapts smoothly to tables, captions, and restrained editorial layouts. A browser-based customizer lets users choose exact weights—such as 400 for dark mode or 450 for light mode—and bake preferred stylistic sets and character variants directly into static files for universal compatibility, backed by coverage across more than 400 Latin-based languages.`,
  fontFile: "/assets/fonts/commit-mono/CommitMono.woff2",
  features: [
    {
      type: "figures", title: "Figures",
      examples: [{ text: "1234567890", label: "Tabular Lining (default)", options: { features: "normal" } }]
    },
    {
      type: "comparison", title: "Code Ligatures", code: "font-feature-settings: 'ss01';",
      before: { features: { ss01: 0 }, size: "compact" }, after: { features: { ss01: 1 }, size: "compact" },
      examples: ["i <= j", "i != j", "i === j"]
    },
    {
      type: "comparison", title: "Arrows", code: "font-feature-settings: 'ss02';",
      before: { features: { ss02: 0 } }, after: { features: { ss02: 1 } }, examples: ["->", "=>", "<->"]
    },
    {
      type: "comparison", title: "Smart Case", code: "font-feature-settings: 'ss03';",
      before: { features: { ss03: 0 } }, after: { features: { ss03: 1 } }, examples: ["H:H", "H+H"]
    },
    {
      type: "comparison", title: "Symbol Spacing", code: "font-feature-settings: 'ss04';",
      before: { features: { ss04: 0 } }, after: { features: { ss04: 1 } }, examples: ["...", "//", "<<<"]
    },
    {
      type: "comparison", title: "Smart Kerning", code: "font-feature-settings: 'ss05';",
      before: { features: { ss05: 0 } }, after: { features: { ss05: 1 } }, examples: ["moi", "imo"]
    },
    {
      type: "comparison", title: "Character Variants", code: "font-feature-settings: 'cv--';",
      before: { features: "normal" },
      examples: [
        { text: "a", label: "'cv01'", after: { features: { cv01: 1 } } },
        { text: "g", label: "'cv02'", after: { features: { cv02: 1 } } },
        { text: "iä", label: "'cv03'", after: { features: { cv03: 1 } } },
        { text: "i", label: "'cv04'", after: { features: { cv04: 1 } } },
        { text: "@", label: "'cv05'", after: { features: { cv05: 1 } } },
        { text: "69", label: "'cv06'", after: { features: { cv06: 1 } } },
        { text: "0", label: "'cv07'", after: { features: { cv07: 1 } } },
        { text: "aefgy", label: "'cv08' · Italic", before: { italic: true, size: "compact" }, after: { features: { cv08: 1 }, italic: true, size: "compact" } },
        { text: "2*2", label: "'cv09'", after: { features: { cv09: 1 } } },
        { text: "l", label: "'cv10'", after: { features: { cv10: 1 } } },
        { text: "1", label: "'cv11'", after: { features: { cv11: 1 } } }
      ]
    }
  ]
};

export default typeface;
