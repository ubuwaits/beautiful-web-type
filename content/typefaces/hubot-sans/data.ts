import { weights } from "@/content/weights";
import { ordinals, standardLigatures } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "hubot-sans",
  name: "Hubot Sans",
  dateAdded: "2026-11-02T20:46:38+01:00",
  category: "Display",
  styles: "Variable",
  glyphCount: 736,
  italic: true,
  weights: weights(200, 300, 400, 500, 600, 700, 800, 900),
  latestRelease: {
    version: "v2.000",
    date: "11 Sep 2024"
  },
  projectUrl: "https://github.com/github/hubot-sans",
  gFontsUrl: "https://fonts.google.com/specimen/Hubot+Sans",
  creator: {
    name: "GitHub & Degarism",
    url: "https://degarism.com/"
  },
  familyFaces: [
    "Mona Sans"
  ],
  summary: "Hubot Sans is GitHub and Degarism’s geometric display family, with squared curves and variable proportions for technical branding, gaming, and bold headings.",
  description: `Developed at GitHub with Deni Anggara of Degarism Studio and released in November 2022 under the SIL Open Font License, Hubot Sans is an expressive geometric sans-serif conceived as the “robotic sidekick” to Mona Sans. Where Mona Sans draws on industrial-era grotesques for general UI and editorial utility, Hubot Sans leans into sharper geometric accents and technical character to give developer interfaces and display settings a distinct voice.

Its anatomy pushes geometric construction into angular, modular territory with boxy counters and flat or chamfered terminal cuts. Straight stems and squared-off curves give words a crisp, structured silhouette that feels engineered rather than calligraphic. At small sizes its open interior counters keep characters clear, while larger scales bring out the sharp geometry and crisp joins that separate it from neutral screen grotesques.

What sets Hubot Sans apart is how it pairs geometric edge with three-axis variable flexibility: weight (<code>wght</code>), width (<code>wdth</code>), and slant (<code>slnt</code>). Designers can tune it continuously across eight named weights from ExtraLight (200) to Black (900), shift smoothly from condensed to expanded widths, and dial in slants for emphasis. Optional OpenType alternates add further variety, including rounded dots, a serifless uppercase <em>I</em>, and alternate forms for <em>l</em> and <em>r</em>.

Hubot Sans excels in section headers, pull quotes, badges, developer tools, gaming interfaces, and technical branding where an unmistakable digital edge adds personality. It pairs naturally with Mona Sans for body copy and everyday interface controls, keeping dense text calm while letting Hubot Sans carry titles and callouts. Shipped as a variable font with broad Latin and Vietnamese coverage, it packs wide visual range into a single file.`,
  fontFile: "/assets/fonts/hubot-sans/glyphs-regular.woff2",
  glyphSource: "/assets/fonts/hubot-sans/HubotSans.woff2",
  features: [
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
    standardLigatures(["ff", "fi", "fl", "ffi", "ffl"]),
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
          label: "'ss01' · Alternate accents",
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
          text: "l",
          label: "'ss02' · Alternate l",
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
          text: "r",
          label: "'ss03' · Alternate r",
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
          text: "I",
          label: "'ss04' · Alternate I",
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
        }
      ]
    }
  ]
};

export default typeface;
