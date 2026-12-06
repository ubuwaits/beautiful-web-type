import { weights } from "@/content/weights";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "google-sans-code",
  name: "Google Sans Code",
  dateAdded: "2026-11-26T20:15:25+01:00",
  category: "Monospaced",
  styles: "Variable",
  italic: true,
  glyphCount: 691,
  weights: weights(300, 400, 500, 600, 700, 800),
  latestRelease: { version: "v7.001", date: "9 Jun 2026" },
  projectUrl: "https://github.com/googlefonts/googlesans-code",
  gFontsUrl: "https://fonts.google.com/specimen/Google+Sans+Code",
  creator: { name: "Google and Universal Thirst", url: "https://github.com/googlefonts/googlesans-code" },
  familyFaces: ["Google Sans Flex"],
  summary: "Google Sans Code brings the rounded forms of Google Sans to a fixed-width alphabet. Its spacing axis lets the same letters take on the narrower and wider proportions of a text face.",
  description: `Developed by Google and Universal Thirst and released open-source in 2025, Google Sans Code is a fixed-width geometric sans-serif built specifically for writing and reading code. Its predecessor, Google Sans Mono, had been created in 2020 for medium-to-large editorial settings, and when it replaced Roboto Mono in Google Chat, programmers struggled to tell lookalike characters such as lowercase <em>a</em> and <em>o</em> apart at small sizes. After studying twenty programming languages, Google and Universal Thirst redrew the letters, numerals, and operators from the ground up, adapting Google’s brand voice into a purpose-built developer face now used for code snippets in Gemini.

The upright Roman builds on a structured geometric foundation tuned to maximize counter space at interface sizes, pairing gradual curve radii with straight vertical stem segments inside rounded letters. Characters prone to confusion borrow traditional text-face cues—including a double-storey <em>a</em> tucking a small bowl beneath a broad arch, alongside distinctive forms for <em>g</em> and <em>Q</em>. Programming punctuation gets equal visual weight alongside alphanumerics, sharpening contrasts like smoothly curved parentheses against curly braces that bend back around a blunt, almost square point.

Two design decisions set Google Sans Code apart from standard coding fonts. First is its expressive true italic, modeled on Ludovico Vicentino degli Arrighi’s early Italian italics to echo handwritten manuscript annotations—providing lively contrast for code comments, with a single-storey <em>a</em> whose straight right stem still keeps it distinct from <em>o</em>. Second, alongside a continuous variable weight axis running from Light (300) to ExtraBold (800) across Roman and Italic files, the variable family incorporates a <code>MONO</code> axis that transitions smoothly between strict monospaced alignment and proportional spacing, letting wide letters like <em>W</em> spread apart while narrow forms like <em>i</em> and <em>l</em> sit closer together.

Google Sans Code excels in code editors, terminals, AI interfaces, and technical documentation, pairing seamlessly with Google Sans and Google Sans Flex when prose and code share a page. Its six named weights and high-contrast italics establish clear syntax hierarchy without heavy reliance on color. Released under the SIL Open Font License, it includes stylistic sets, localized forms, box-drawing characters, geometric symbols, and broad Latin coverage spanning nearly 500 languages.`,
  fontFile: "/assets/fonts/google-sans-code/GoogleSansCode.woff2",
  features: [
    { type: "axis", title: "Proportional to Monospaced", axis: "MONO", text: "Will", values: [0, 0.5, 1] },
    {
      type: "comparison", title: "Single-storey g", code: "font-feature-settings: 'ss01';",
      before: { features: { ss01: 0 } }, after: { features: { ss01: 1 } },
      examples: ["g", { text: "g", label: "Italic", before: { italic: true }, after: { italic: true } }]
    },
    {
      type: "figures", title: "Figures",
      examples: [
        { text: "0123456789", label: "Tabular lining (default)" },
        { text: "1/2 3/4", label: "Fractions · frac", options: { features: { frac: 1 } } },
        { text: "123", reference: "x", label: "Superscripts · sups", options: { features: { sups: 1 } } },
        { text: "1a 2o", label: "Ordinals · ordn", options: { features: { ordn: 1 } } }
      ]
    }
  ]
};

export default typeface;
