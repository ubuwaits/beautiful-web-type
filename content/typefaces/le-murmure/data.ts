import { weights } from "@/content/weights";
import { ordinals, standardLigatures } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "le-murmure",
  name: "Le Murmure",
  dateAdded: "2018-11-25T14:44:44+01:00",
  category: "Display",
  styles: 1,
  glyphCount: 655,
  weights: weights(400),
  latestRelease: {
    version: "v1.2",
    date: "23 Mar 2021"
  },
  projectUrl: "https://velvetyne.fr/fonts/le-murmure/",
  creator: {
    name: "Jérémy Landes",
    url: "http://studiotriple.fr"
  },
  summary: "Le Murmure is Jérémy Landes’s condensed display face, with unusual proportions and alternate glyphs for exhibition identities, posters, and editorial titles.",
  description: `Jérémy Landes drew Le Murmure in 2018 for the French design agency Murmure. The commission called for a distinctive way to set the agency’s name. Its repeated letters make a particularly good specimen of the finished typeface.

Le Murmure takes the narrow proportions of magazine headlines to an extreme. The long sides of the capital <em>O</em> run almost parallel, with very little room left for the curves at the top and bottom. In the lowercase, the lower loop of the <em>g</em> spreads well beyond the width of its upper bowl, breaking the pattern of close vertical strokes.

The family comes in a single Regular weight, but there are several ways to set the same word. OpenType stylistic sets offer different constructions of <em>M</em>, <em>m</em>, and <em>N</em>, along with alternatives for individual letters such as <em>A</em> and <em>r</em>.

Those choices are especially useful in a wordmark or a recurring masthead, where it’s worth adjusting a title letter by letter. On a poster, the narrow capitals leave room to increase the type size considerably before a long name wraps.`,
  fontFile: "/assets/fonts/le-murmure/Le_Murmure-Regular.woff2",
  features: [
    standardLigatures(["ff", "ffi", "ffl", "fi", "fl"], { contextual: true }),
    {
      type: "comparison",
      title: "Discretionary Ligatures",
      code: "font-feature-settings: 'dlig';",
      before: { features: { dlig: 0 } },
      after: { features: { dlig: 1 } },
      examples: ["ИЙ", "ий"]
    },
    {
      type: "figures",
      title: "Figures",
      options: { direction: "auto" },
      examples: [
        { text: "1234567890", label: "Proportional Lining (default)", options: { features: "normal" } },
        { text: "1234567890", label: "Proportional Oldstyle: 'onum'", options: { features: { onum: 1 } } },
        { text: "0", label: "Slashed Zero: 'zero'", options: { features: { zero: 1 } } }
      ]
    },
    ordinals(["3a", "4o"]),
    {
      type: "comparison",
      title: "Stylistic Sets",
      code: "font-feature-settings: 'ss--';",
      examples: [
        { text: "fjMm", label: "'ss01'", before: { features: { ss01: 0 } }, after: { features: { ss01: 1 } } },
        { text: "MmNn", label: "'ss02'", before: { features: { ss02: 0 } }, after: { features: { ss02: 1 } } },
        { text: "A", label: "'ss03'", before: { features: { ss03: 0 } }, after: { features: { ss03: 1 } } },
        { text: "r", label: "'ss04'", before: { features: { ss04: 0 } }, after: { features: { ss04: 1 } } },
        { text: "MW", label: "'ss05'", before: { features: { ss05: 0 } }, after: { features: { ss05: 1 } } },
        { text: "QR", label: "'ss07'", before: { features: { ss07: 0 } }, after: { features: { ss07: 1 } } },
        { text: "KM", label: "'ss08'", before: { features: { ss08: 0 } }, after: { features: { ss08: 1 } } }
      ]
    },
    {
      type: "comparison",
      title: "Stylistic Alternates",
      code: "font-feature-settings: 'salt';",
      before: { features: { salt: 0 } },
      after: { features: { salt: 1 } },
      examples: [{ text: "MNSZ", label: "'salt'" }]
    },
    {
      type: "comparison",
      title: "Titling Alternates",
      code: "font-feature-settings: 'titl';",
      before: { features: { titl: 0 } },
      after: { features: { titl: 1 } },
      examples: ["fjmn", "szŹź", "ŻżŽž", "ИЙМШ", "шщ"]
    }
  ],
};

export default typeface;
