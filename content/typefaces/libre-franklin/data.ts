import { weights } from "@/content/weights";
import { ordinals, standardLigatures } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "libre-franklin",
  name: "Libre Franklin",
  dateAdded: "2018-10-15",
  category: "Sans-Serif",
  styles: 18,
  glyphCount: 1007,
  italic: true,
  weights: weights(
    100,
    { weight: 200, name: "Extra-Light" },
    300,
    400,
    500,
    { weight: 600, name: "Semi-Bold" },
    700,
    { weight: 800, name: "Extra-Bold" },
    900
  ),
  latestRelease: {
    version: "v3.000",
    date: "27 Aug 2025"
  },
  projectUrl: "https://github.com/impallari/Libre-Franklin",
  gFontsUrl: "https://fonts.google.com/specimen/Libre+Franklin",
  creator: {
    name: "Impallari Type",
    url: "https://github.com/impallari"
  },
  summary: "Libre Franklin expands Morris Fuller Benton’s American gothic into a broad family, with nine weights and a sturdy rhythm for interfaces and editorial text.",
  description: `Pablo Impallari and his collaborators at Impallari Type expanded Morris Fuller Benton’s Franklin Gothic into a family of nine weights. The original, drawn for American Type Founders in the early twentieth century, is best known for the heavy lettering of American advertising and newspaper headlines.

Much of that character survives in the lighter weights. The lowercase <em>a</em> has a broad bowl, the <em>g</em> has a closed lower loop, and the leg of the capital <em>R</em> turns down quite abruptly. The slight changes in stroke thickness are easiest to see where a curve meets a straight stem.

Libre Franklin runs from Thin to Black, with an italic for each weight. In Black the broad shoulders and close spacing give even a short headline considerable weight. Regular leaves more space inside the letters, making it a good choice for introductions and short articles.

The range is particularly useful on a news site, where a section name, headline, and byline often appear within a few lines of one another. The family also served as the starting point for Public Sans, developed for the United States Web Design System.`,
  fontFile: "/assets/fonts/libre-franklin/LibreFranklin-Regular.woff2",
  features: [
    standardLigatures(["ff", "fi", "fl", "ffi", "ffl"], { contextual: true }),
    {
      type: "figures",
      title: "Figures",
      options: { direction: "auto" },
      examples: [
        { text: "1234567890", label: "Proportional Lining (default)", options: { features: "normal" } },
        { text: "1/2 3/4", label: "Fractions: 'frac'", options: { features: { frac: 1 } } },
        { text: "123", label: "Numerators: 'numr'", reference: "H", options: { features: { numr: 1 } } },
        { text: "123", label: "Denominators: 'dnom'", reference: "H", options: { features: { dnom: 1 } } },
        { text: "123", label: "Subscripts: 'subs'", reference: "H", options: { features: { subs: 1 } } },
        { text: "123", label: "Scientific Inferiors: 'sinf'", reference: "H", options: { features: { sinf: 1 } } },
        { text: "123", label: "Superscripts: 'sups'", reference: "H", options: { features: { sups: 1 } } }
      ]
    },
    ordinals(["3a", "4o", "No."])
  ],
};

export default typeface;
