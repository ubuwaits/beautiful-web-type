import { weights } from "@/content/weights";
import { ordinals, standardLigatures } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "source-sans-pro",
  name: "Source Sans Pro",
  dateAdded: "2018-11-27T14:43:08+01:00",
  category: "Sans-Serif",
  styles: "Variable",
  glyphCount: 2478,
  italic: true,
  smallcap: true,
  weights: weights(200, 300, 400, 500, 600, 700, 800, 900),
  latestRelease: {
    version: "v3.052R",
    date: "4 Apr 2023"
  },
  projectUrl: "https://github.com/adobe-fonts/source-sans-pro",
  gFontsUrl: "https://fonts.google.com/specimen/Source+Sans+3",
  creator: {
    name: "Paul D. Hunt",
    url: "https://github.com/pauldhunt"
  },
  summary: "Source Sans Pro is Paul D. Hunt’s humanist sans serif for Adobe, with open apertures, true italics, and a broad weight range for interfaces and continuous prose.",
  description: `When Adobe published Source Sans Pro in 2012, it was the company’s first open-source type family. Paul D. Hunt drew it for software interfaces, taking cues from the American gothics of Morris Fuller Benton. It became the starting point for the fixed-width Source Code Pro and a companion to Frank Grießhammer’s Source Serif Pro.

The lowercase is relatively narrow, with open ends on the <em>c</em> and <em>e</em>. The small upper bowl of the <em>g</em> leaves room for a broad lower loop, and the foot of the <em>l</em> turns out to the right. Those details help distinguish letters in the short, unfamiliar strings common in menus and file lists.

The italic introduces cursive shapes that stand out in a line of roman. Stylistic sets offer further choices, including a barred capital <em>I</em> and alternate drawings of the lowercase <em>a</em>, <em>g</em>, and <em>l</em>.

Source Sans Pro works well across the different scales of a documentation site. It can fit several levels of navigation in a sidebar and still read comfortably in longer instructions. The default tabular figures are convenient for columns of file sizes and modification times.`,
  familyFaces: [
    "Source Code Pro",
    "Source Serif Pro"
  ],
  fontFile: "/assets/fonts/source-sans-pro/glyphs-regular.woff2",
  glyphSource: "/assets/fonts/source-sans-pro/SourceSansVariable-Roman.ttf.woff2",
  features: [
    standardLigatures(["ff", "fft", "ft"], { contextual: true }),
    {
      type: "figures",
      title: "Figures",
      options: { direction: "auto" },
      examples: [
        { text: "1234567890", label: "Tabular Lining (default)", options: { features: "normal" } },
        { text: "1234567890", label: "Tabular Oldstyle: 'onum'", options: { features: { onum: 1 } } },
        {
          text: "1234567890",
          label: "Proportional Oldstyle: 'onum', 'pnum'",
          options: { features: { onum: 1, pnum: 1 } }
        },
        { text: "1/2 3/4", label: "Fractions: 'frac'", options: { features: { frac: 1 } } },
        { text: "0", label: "Slashed Zero: 'zero'", options: { features: { zero: 1 } } },
        { text: "123", label: "Numerators: 'numr'", reference: "H", options: { features: { numr: 1 } } },
        { text: "123", label: "Denominators: 'dnom'", reference: "H", options: { features: { dnom: 1 } } },
        { text: "123", label: "Subscripts: 'subs'", reference: "H", options: { features: { subs: 1 } } },
        { text: "123", label: "Scientific Inferiors: 'sinf'", reference: "H", options: { features: { sinf: 1 } } },
        { text: "123", label: "Superscripts: 'sups'", reference: "H", options: { features: { sups: 1 } } }
      ]
    },
    ordinals(["1st", "3a"]),
    {
      type: "comparison",
      title: "Stylistic Sets",
      code: "font-feature-settings: 'ss--';",
      examples: [
        { text: "I", label: "'ss01'", before: { features: { ss01: 0 } }, after: { features: { ss01: 1 } } },
        { text: "agl", label: "'ss02'", before: { features: { ss02: 0 } }, after: { features: { ss02: 1 } } },
        { text: "l·l", label: "'ss05'", before: { features: { ss05: 0 } }, after: { features: { ss05: 1 } } },
        { text: "a", label: "'ss06'", before: { features: { ss06: 0 } }, after: { features: { ss06: 1 } } },
        { text: "0123", label: "'ss09'", before: { features: { ss09: 0 } }, after: { features: { ss09: 1 } } },
        { text: "0", label: "'ss10'", before: { features: { ss10: 0 } }, after: { features: { ss10: 1 } } }
      ]
    },
    {
      type: "comparison",
      title: "Case Sensitive Forms",
      code: "font-feature-settings: 'case';",
      before: { features: { case: 0 } },
      after: { features: { case: 1 } },
      examples: ["89@¡"]
    }
  ],
};

export default typeface;
