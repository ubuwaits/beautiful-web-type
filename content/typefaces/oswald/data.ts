import { weights } from "@/content/weights";
import { ordinals, standardLigatures } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "oswald",
  name: "Oswald",
  dateAdded: "2018-10-15",
  category: "Display",
  styles: 6,
  glyphCount: 771,
  weights: weights(
    { weight: 200, name: "Extra-Light" },
    300,
    400,
    500,
    { weight: 600, name: "Semi-Bold" },
    700
  ),
  latestRelease: {
    version: "v4.103",
    date: "20 Jul 2023"
  },
  projectUrl: "https://github.com/googlefonts/OswaldFont",
  gFontsUrl: "https://fonts.google.com/specimen/Oswald",
  creator: {
    name: "Vernon Adams",
    url: "https://fonts.google.com/?query=Vernon+Adams"
  },
  summary: "Oswald reworks early American condensed gothics for screens, offering narrow proportions and variable weight for headlines, navigation, and poster typography.",
  description: `Vernon Adams released Oswald in 2011, adapting the narrow American gothic lettering of the early twentieth century for the web. Its chief reference was Alternate Gothic, a series of condensed types Morris Fuller Benton drew for American Type Founders.

The capital <em>O</em> shows how Oswald saves space. Long, straight sides carry most of the height, with tight curves confined to the top and bottom. The lowercase <em>o</em> follows the same pattern. Even the <em>M</em> and <em>W</em> take up relatively little room beside the other capitals.

Six named weights run from ExtraLight to Bold. In the lighter styles, the narrow white spaces between strokes are easy to see. In Bold, consecutive capitals form a dense line, especially in words with several verticals such as <em>LIMIT</em>.

Oswald is useful when the height of a headline matters as much as its length. A long place name can stay large enough to read across a poster, or a section title can fit above a narrow column. For a paragraph below it, a wider text face gives the eye more variation from letter to letter.`,
  fontFile: "/assets/fonts/oswald/Oswald-Regular.woff2",
  features: [
    standardLigatures(["ffi", "ffl", "fi", "fl", "ff"], { contextual: true }),
    {
      type: "comparison",
      title: "Discretionary Ligatures",
      code: "font-feature-settings: 'dlig';",
      before: { features: { dlig: 0 } },
      after: { features: { dlig: 1 } },
      examples: ["fĳ", "ffĳ"]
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
    ordinals(["3a", "4o", "No."])
  ],
};

export default typeface;
