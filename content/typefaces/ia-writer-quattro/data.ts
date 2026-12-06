import { weights } from "@/content/weights";
import { ordinals } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "ia-writer-quattro",
  name: "iA Writer Quattro",
  dateAdded: "2019-01-30T19:09:35+01:00",
  category: "Sans-Serif",
  styles: "Variable",
  glyphCount: 1182,
  italic: true,
  weights: weights(400, 500, 600, 700),
  latestRelease: {
    version: "v2.0",
    date: "25 Dec 2018"
  },
  projectUrl: "https://github.com/iaolo/iA-Fonts",
  creator: {
    name: "iA",
    url: "https://ia.net"
  },
  summary: "iA Writer Quattro is a four-width writing font derived from IBM Plex, balancing the structure of monospacing with more varied spacing for drafting and revision.",
  description: `Released in December 2018 by Information Architects—led by Oliver Reichenstein—iA Writer Quattro is a quasi-proportional sans-serif built for writing and reading environments. Extending the studio’s exploration of fixed-pitch composition tools from Nitti and iA Writer Mono (derived from IBM Plex Mono) to the two-width iA Writer Duo, Quattro seeks a middle ground between a rigid monospace grid and traditional proportional spacing. Released under the SIL Open Font License, it balances typewriter-like structure with smoother reading flow.

Rooted in its IBM Plex ancestry, Quattro pairs crisp, candid apertures and open counters with subtle chamfers at inner junctions. Its defining structural trait is a four-width horizontal system that slots slender letters into compact widths, keeps standard letters near a median width, and gives broad characters like <em>m</em> and <em>w</em> wider berths. That stepped pacing avoids the wide gaps around narrow letters and tight crowding in wide ones common to strict monospaced fonts, creating an even, calm line rhythm on screen.

What sets iA Writer Quattro apart is how it steps between monospaced discipline and proportional ease across four distinct character widths while retaining wider word spaces and fixed-width punctuation. Available in Regular and Bold—offered as static styles as well as Roman and Italic variable fonts—it includes true cursive italics with single-storey constructions and flowing exits for clear contrast. Those quantized widths save horizontal room on smaller screens while keeping prose structured during drafting and revision.

iA Writer Quattro excels in Markdown editors, note-taking apps, drafting tools, essays, and personal publishing sites where writing and reading share the same space. Its Regular and Bold cuts handle body text and headings cleanly without needing an extra typeface, though its stepped spacing is less suited to strict code alignment than iA Writer Mono. Shipped with broad multilingual coverage spanning Latin, Cyrillic, and Vietnamese across hundreds of languages, it brings a focused, ergonomic rhythm to long-form digital prose.`,
  fontFile: "/assets/fonts/ia-writer-quattro/iAWriterQuattroV.woff2",
  features: [
    {
      type: "figures",
      title: "Figures",
      options: { direction: "auto" },
      examples: [
        { text: "1234567890", label: "Tabular Lining (default)", options: { features: "normal" } },
        { text: "1/2 3/4", label: "Fractions: 'frac'", options: { features: { frac: 1 } } },
        { text: "0", label: "Slashed Zero: 'zero'", options: { features: { zero: 1 } } },
        { text: "123", label: "Numerators: 'numr'", reference: "H", options: { features: { numr: 1 } } },
        { text: "123", label: "Denominators: 'dnom'", reference: "H", options: { features: { dnom: 1 } } },
        { text: "123", label: "Scientific Inferiors: 'sinf'", reference: "H", options: { features: { sinf: 1 } } },
        { text: "123", label: "Superscripts: 'sups'", reference: "H", options: { features: { sups: 1 } } }
      ]
    },
    ordinals(["3a", "4o"]),
    {
      type: "comparison",
      title: "Stylistic Sets",
      code: "font-feature-settings: 'ss--';",
      examples: [
        { text: "a", label: "'ss01'", before: { features: { ss01: 0 } }, after: { features: { ss01: 1 } } },
        { text: "g", label: "'ss02'", before: { features: { ss02: 0 } }, after: { features: { ss02: 1 } } },
        { text: "0", label: "'ss03'", before: { features: { ss03: 0 } }, after: { features: { ss03: 1 } } },
        { text: "0", label: "'ss04'", before: { features: { ss04: 0 } }, after: { features: { ss04: 1 } } },
        { text: "ß", label: "'ss05'", before: { features: { ss05: 0 } }, after: { features: { ss05: 1 } } }
      ]
    }
  ],
};

export default typeface;
