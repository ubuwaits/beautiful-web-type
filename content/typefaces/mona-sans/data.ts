import { weights } from "@/content/weights";
import { ordinals, standardLigatures } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "mona-sans",
  name: "Mona Sans",
  dateAdded: "2026-11-02T20:46:38+01:00",
  category: "Sans-Serif",
  styles: "Variable",
  glyphCount: 797,
  italic: true,
  weights: weights(200, 300, 400, 500, 600, 700, 800, 900),
  latestRelease: {
    version: "v2.027",
    date: "19 May 2026"
  },
  projectUrl: "https://github.com/github/mona-sans",
  gFontsUrl: "https://fonts.google.com/specimen/Mona+Sans",
  creator: {
    name: "GitHub & Degarism",
    url: "https://degarism.com/"
  },
  familyFaces: [
    "Hubot Sans"
  ],
  summary: "Mona Sans is GitHub and Degarism’s variable sans serif, with industrial curves and flexible proportions for interfaces, developer tools, and brand headlines.",
  description: `GitHub developed Mona Sans with Degarism and released it alongside Hubot Sans in 2022. Of the two families, Mona Sans has the quieter shapes, suited to the mix of navigation, documentation, and product announcements on a software site.

The rounded letters flatten slightly at the sides, giving the capital <em>O</em> a squarer outline than a circle. The leg of the <em>R</em> bends down into a vertical stroke. One of the more unusual details appears in the <em>Q</em>, whose tail changes position with optical size.

At small optical sizes the tail cuts diagonally across the bowl. At the display end it runs along the baseline, extending the bottom of the letter to the right. The spacing tightens as well. Separate width and weight controls let a designer adjust the length and darkness of a line independently.

A slightly condensed setting can make room for a long repository name in a sidebar. At the other end of the range, a wide, heavy setting gives a short release title more presence. Tabular figures are useful for columns of counts and build times.`,
  fontFile: "/assets/fonts/mona-sans/glyphs-regular.woff2",
  glyphSource: "/assets/fonts/mona-sans/MonaSans.woff2",
  features: [
    {
      type: "axis",
      title: "Optical Size",
      axis: "opsz",
      text: "Optical",
      values: [
        0,
        50,
        100
      ]
    },
    {
      type: "axis",
      title: "Width",
      axis: "wdth",
      text: "Flexible",
      values: [
        75,
        100,
        125
      ]
    },
    standardLigatures(["ff", "fi", "fl", "ffi", "fy", "ti", "tt"]),
    {
      type: "figures",
      title: "Figures",
      examples: [
        {
          text: "1234567890",
          label: "Proportional Lining (default)",
          options: {
            features: "normal"
          }
        },
        {
          text: "1234567890",
          label: "Tabular Lining: 'tnum'",
          options: {
            features: {
              tnum: 1
            }
          }
        },
        {
          text: "1/2 3/4",
          label: "Fractions: 'frac'",
          options: {
            features: {
              frac: 1
            }
          }
        },
        {
          text: "123",
          reference: "H",
          label: "Numerators: 'numr'",
          options: {
            features: {
              numr: 1
            }
          }
        },
        {
          text: "123",
          reference: "H",
          label: "Denominators: 'dnom'",
          options: {
            features: {
              dnom: 1
            }
          }
        },
        {
          text: "123",
          reference: "H",
          label: "Subscripts: 'subs'",
          options: {
            features: {
              subs: 1
            }
          }
        },
        {
          text: "123",
          reference: "H",
          label: "Scientific Inferiors: 'sinf'",
          options: {
            features: {
              sinf: 1
            }
          }
        },
        {
          text: "123",
          reference: "H",
          label: "Superscripts: 'sups'",
          options: {
            features: {
              sups: 1
            }
          }
        }
      ]
    },
    ordinals(["1st", "3a"]),
    {
      type: "comparison",
      title: "Case Sensitive Forms",
      code: "font-feature-settings: 'case';",
      before: {
        features: {
          case: 0
        }
      },
      after: {
        features: {
          case: 1
        }
      },
      examples: [
        "¿¡",
        "H–H"
      ]
    },
    {
      type: "comparison",
      title: "Stylistic Sets",
      code: "font-feature-settings: 'ss--';",
      examples: [
        {
          text: "Äé",
          label: "'ss01' · Square accents",
          before: {
            features: {
              ss01: 0
            }
          },
          after: {
            features: {
              ss01: 1
            }
          }
        },
        {
          text: "I",
          label: "'ss02' · Wide uppercase I",
          before: {
            features: {
              ss02: 0
            }
          },
          after: {
            features: {
              ss02: 1
            }
          }
        },
        {
          text: "l",
          label: "'ss03' · Lowercase l with tail",
          before: {
            features: {
              ss03: 0
            }
          },
          after: {
            features: {
              ss03: 1
            }
          }
        },
        {
          text: "l",
          label: "'ss04' · Lowercase l with top serif",
          before: {
            features: {
              ss04: 0
            }
          },
          after: {
            features: {
              ss04: 1
            }
          }
        },
        {
          text: "a",
          label: "'ss05' · Double-storey a",
          before: {
            features: {
              ss05: 0
            }
          },
          after: {
            features: {
              ss05: 1
            }
          }
        },
        {
          text: "g",
          label: "'ss06' · Double-storey g",
          before: {
            features: {
              ss06: 0
            }
          },
          after: {
            features: {
              ss06: 1
            }
          }
        },
        {
          text: "G",
          label: "'ss07' · Square G",
          before: {
            features: {
              ss07: 0
            }
          },
          after: {
            features: {
              ss07: 1
            }
          }
        },
        {
          text: "0",
          label: "'ss08' · Tabular zero",
          before: {
            features: {
              ss08: 0,
              tnum: 1
            }
          },
          after: {
            features: {
              ss08: 1,
              tnum: 1
            }
          }
        },
        {
          text: "Q",
          label: "'ss09' · Alternate Q",
          before: {
            features: {
              ss09: 0
            }
          },
          after: {
            features: {
              ss09: 1
            }
          }
        },
        {
          text: "J",
          label: "'ss10' · Alternate J",
          before: {
            features: {
              ss10: 0
            }
          },
          after: {
            features: {
              ss10: 1
            }
          }
        }
      ]
    }
  ]
};

export default typeface;
