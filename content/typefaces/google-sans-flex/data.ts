import { weights } from "@/content/weights";
import { standardLigatures } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "google-sans-flex",
  name: "Google Sans Flex",
  dateAdded: "2026-11-26T19:08:35+01:00",
  category: "Sans-Serif",
  styles: "Variable",
  italic: true,
  glyphCount: 686,
  weights: weights(100, 200, 300, 400, 500, 600, 700, 800, 900),
  latestRelease: { version: "v5.000", date: "9 Oct 2026" },
  projectUrl: "https://github.com/googlefonts/googlesans-flex",
  gFontsUrl: "https://fonts.google.com/specimen/Google+Sans+Flex",
  creator: { name: "Google", url: "https://design.google/library/google-sans-flex-font" },
  familyFaces: ["Google Sans Code"],
  summary: "Google Sans Flex extends Google’s geometric brand typeface with variable width, optical size, and rounded terminals for interface text and display headings.",
  description: `Tracing its roots to Product Sans—the geometric lettering Google introduced with its 2015 identity—and the subsequent Google Sans interface family, Google Sans Flex was developed by Google alongside variable-font specialists at Font Bureau and Pathfinders. Released as open source under the SIL Open Font License in 2025, it was built to carry a single brand voice across every screen size, from tiny watch-face labels to large titles on a phone.

Grounded in a geometric skeleton, the upright echoes the circular bowl of the lowercase <em>g</em> across <em>o</em> and <em>e</em>, giving running text a clean, steady rhythm. Optical sizing adjusts letterform drawing and spacing across the size scale, keeping compact captions legible while tightening proportions for display headings. By default, the family pairs a double-storey <em>a</em> with a single-storey <em>g</em>, and separate stylistic sets let designers reverse either choice independently.

What sets Google Sans Flex apart is its six-axis variable design space spanning weight, width, optical size, slant, grade, and roundness. Narrow widths fit long headings cleanly into tight measures, slant runs continuously from upright to a ten-degree italic, and grade (<code>GRAD</code>) fine-tunes perceived darkness. The roundness axis (<code>ROND</code>) shifts the character of the face entirely, softening flat stroke ends—like the terminals on <em>l</em>—into rounded caps that stand out clearly in heavy headlines.

Google Sans Flex excels in responsive interfaces, mobile apps, dashboards, and expressive branding where typography needs to adapt dynamically across layouts. A single file comfortably handles compact UI controls, body text, and bold display moments, pairing seamlessly with Google Sans Code when interfaces include code snippets. Rounded out with optional tabular figures that keep clocks and live counters aligned, it ships with Latin and Vietnamese coverage spanning more than 450 languages.`,
  fontFile: "/assets/fonts/google-sans-flex/GoogleSansFlex.woff2",
  features: [
    { type: "axis", title: "Roundness", axis: "ROND", text: "Flat", values: [0, 50, 100] },
    { type: "axis", title: "Width", axis: "wdth", text: "Wide", values: [25, 100, 151] },
    { type: "axis", title: "Optical Size", axis: "opsz", text: "Type", values: [1, 18, 144] },
    { type: "axis", title: "Slant", axis: "slnt", text: "Tilt", values: [0, -5, -10] },
    {
      type: "comparison", title: "Stylistic Sets",
      before: { features: "normal" },
      examples: [
        { text: "a", label: "Single-storey a · ss01", after: { features: { ss01: 1 } } },
        { text: "g", label: "Double-storey g · ss02", after: { features: { ss02: 1 } } },
        { text: "©", label: "Alternate copyright · ss09", after: { features: { ss09: 1 } } }
      ]
    },
    standardLigatures(["fi", "fl", "ffi"]),
    {
      type: "figures", title: "Figures",
      examples: [
        { text: "0123456789", label: "Proportional lining (default)" },
        { text: "0123456789", label: "Tabular lining · tnum", options: { features: { tnum: 1 } } },
        { text: "1/2 3/4", label: "Fractions · frac", options: { features: { frac: 1 } } },
        { text: "0", label: "Slashed zero · zero", options: { features: { zero: 1 } } }
      ]
    }
  ]
};

export default typeface;
