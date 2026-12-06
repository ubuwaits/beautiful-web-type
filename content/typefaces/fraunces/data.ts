import { weights } from "@/content/weights";
import { standardLigatures } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "fraunces",
  name: "Fraunces",
  dateAdded: "2020-11-22T19:11:00+01:00",
  category: "Display",
  styles: "Variable",
  glyphCount: 698,
  italic: true,
  weights: weights(
    100,
    { weight: 200, name: "Extra-Light" },
    300,
    400,
    500,
    600,
    700,
    { weight: 800, name: "Extra-Bold" },
    900
  ),
  latestRelease: {
    version: "v1.0",
    date: "29 Oct 2020"
  },
  projectUrl: "https://github.com/undercasetype/Fraunces",
  creator: {
    name: "Undercase Type",
    url: "http://www.undercase.xyz"
  },
  summary: "Fraunces is Undercase Type’s variable Old Style display serif, with weight, optical size, softness, and wonk controls for expressive editorial typography.",
  description: `Commissioned by Google Fonts and designed by Phaedra Charles and Flavia Zimbardi of Undercase Type, Fraunces is a soft, expressive serif released in 2020. Rather than reviving sober Renaissance book faces, it draws from early twentieth-century “Old Style” display types such as Windsor, Souvenir, and the Cooper series—a vernacular genre where personality takes precedence over neutrality. Reimagined as a modern variable font, it brings tactile warmth to digital typography without acting as a nostalgic facsimile.

Shaped by relaxed proportions and inky curves, Fraunces avoids both the sharp rigidity of Didones and the cool uniformity of neo-grotesques. Cupped, softly bracketed serifs ground letters along the baseline, while rounded teardrop terminals on <em>c</em>, <em>f</em>, and <em>r</em> and generous counters keep lines lively and clear. Its optical-size axis (<code>opsz</code>, 9–144) reshapes contrast across scales, reinforcing hairlines and opening spacing at text sizes while sharpening thick-to-thin transitions for display settings.

What sets Fraunces apart is its four-axis variable engine pairing Weight (<code>wght</code>, 100–900) and Optical Size with two custom controls: Softness (<code>SOFT</code>) and Wonk (<code>WONK</code>). Softness shifts letterforms continuously from crisp, high-contrast Sharp cuts to pillowy SuperSoft contours. Wonk toggles alternate glyphs—including Windsor-inspired leaning <em>h</em>, <em>m</em>, and <em>n</em> forms in the roman and flagged ball terminals in its true cursive italic—switching off automatically at 18 pt and below for readability while staying optional at display scale.

Fraunces moves cleanly between display drama and approachable editorial prose. Dialed up in weight, softness, or wonkiness, it excels on packaging, book jackets, hospitality branding, and editorial mastheads; at smaller optical sizes with Wonk off, it handles short-to-medium reading cleanly and pairs effortlessly with understated sans-serifs. Released under the SIL Open Font License in matching Roman and Italic variable files, it covers Latin Extended and Vietnamese across more than 400 languages.`,
  fontFile: "/assets/fonts/fraunces/glyphs-regular.woff2",
  glyphSource: "/assets/fonts/fraunces/Fraunces.woff2",
  features: [
    { type: "axis", title: "Wonk", axis: "WONK", text: "mnhs&", values: [0, 1] },
    { type: "axis", title: "Softness", axis: "SOFT", text: "Softness", values: [0, 50, 100] },
    { type: "axis", title: "Optical Size", axis: "opsz", text: "Optical", values: [9, 68, 144] },
    standardLigatures(["ff", "fi", "fl", "ffi", "ffl"], { contextual: true }),
    {
      type: "figures",
      title: "Figures",
      options: { direction: "auto", features: "normal" },
      examples: [{ text: "1234567890", label: "Proportional Lining (default)" }]
    },
    {
      type: "comparison",
      title: "Case Sensitive Forms",
      code: "font-feature-settings: 'case';",
      before: { features: { case: 0 } },
      after: { features: { case: 1 } },
      examples: ["agil"]
    },
    {
      type: "comparison",
      title: "Stylistic Set 01",
      code: "font-feature-settings: 'ss01';",
      before: { features: { ss01: 0 }, axes: { opsz: 72, WONK: 1 }, opticalSizing: "none" },
      after: { features: { ss01: 1 }, axes: { opsz: 72, WONK: 1 }, opticalSizing: "none" },
      examples: [{ text: "&hm", label: "'ss01' · opsz 72 · WONK 1" }]
    }
  ],
};

export default typeface;
