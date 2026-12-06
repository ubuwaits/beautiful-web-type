import { weights } from "@/content/weights";
import { ordinals, standardLigatures } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "commissioner",
  name: "Commissioner",
  dateAdded: "2025-06-06T10:15:37+02:00",
  category: "Sans-Serif",
  styles: "Variable",
  glyphCount: 1172,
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
    version: "v1.012",
    date: "18 Nov 2025"
  },
  projectUrl: "https://github.com/kosbarts/Commissioner",
  gFontsUrl: "https://fonts.google.com/specimen/Commissioner",
  creator: {
    name: "Kostas Bartsokas",
    url: "https://kostasbartsokas.com/"
  },
  summary: "Commissioner is Kostas Bartsokas’s variable sans serif, with flare and volume axes that shift its terminals from restrained text forms to inscriptional display.",
  description: `Designed by Greek type designer Kostas Bartsokas, Commissioner is a low-contrast humanist sans-serif that spans the territory between neutral text typography and carved stone inscriptions. Recalling the classical proportions and subtle taper of Hermann Zapf’s Optima, it was built to move from understated running copy to expressive display settings within a single family. Rather than treating non-Latin scripts as an afterthought, Bartsokas developed its Latin, Cyrillic, and native Greek character sets together under one shared design system.

In its default state, Commissioner behaves like a calm, straight-stemmed sans-serif with balanced proportions and restrained contrast. Unlike geometric faces with uniform capital widths, its uppercase honors classical Roman proportions, bringing a measured, natural rhythm to titles and all-caps labels. Generous counters and open apertures keep the lowercase clear and airy across dense paragraphs on both print and screen.

What sets Commissioner apart is its pair of custom variable axes—Flare (<code>FLAR</code>) and Volume (<code>VOLM</code>)—operating alongside standard weight and slant. Increasing Flare widens the terminals into crisp glyphic serifs and adds subtle character to stroke junctions; pushing Volume expands those flares into pronounced, wedge-like endings. Through those two controls, a single structural skeleton shifts smoothly from a disciplined grotesque to a sculpted inscriptional display face.

Commissioner excels as a self-contained family for editorial sites, cultural institutions, branding, and multilingual interfaces. Its straight-stemmed weights handle extended body text and technical captions cleanly, while flared and high-volume cuts bring warmth and distinction to headlines and pull quotes—all without needing a secondary display typeface. Released as an open-source variable font with harmonized Latin, Cyrillic, and Greek coverage, it packs an uncommon amount of typographic range into one file.`,
  fontFile: "/assets/fonts/commissioner/glyphs-regular.woff2",
  glyphSource: "/assets/fonts/commissioner/Commissioner[FLAR,VOLM,wght].woff2",
  features: [
    standardLigatures(["ff", "fi", "fl", "ffi", "ffl"], { contextual: true }),
    {
      type: "comparison",
      title: "Contextual Alternates",
      code: "font-feature-settings: 'calt';",
      before: { features: { calt: 0 } },
      after: { features: { calt: 1 } },
      examples: ["fb", "ßA", "ΆΆ"]
    },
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
    ordinals(["3a", "4o", "No."]),
    {
      type: "comparison",
      title: "Stylistic Sets",
      code: "font-feature-settings: 'ss--';",
      examples: [
        { text: "G", label: "'ss01'", before: { features: { ss01: 0 } }, after: { features: { ss01: 1 } } },
        { text: "б", label: "'ss02'", before: { features: { ss02: 0 } }, after: { features: { ss02: 1 } } }
      ]
    },
    {
      type: "comparison",
      title: "Case Sensitive Forms",
      code: "font-feature-settings: 'case';",
      before: { features: { case: 0 } },
      after: { features: { case: 1 } },
      examples: ["()-@", "[]{}", "«·»΄"]
    }
  ],
};

export default typeface;
