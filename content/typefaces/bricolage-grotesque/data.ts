import { weights } from "@/content/weights";
import { ordinals } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "bricolage-grotesque",
  name: "Bricolage Grotesque",
  dateAdded: "2026-11-02T19:06:30+01:00",
  category: "Display",
  styles: "Variable",
  glyphCount: 597,
  weights: weights(200, 300, 400, 500, 600, 700, 800),
  latestRelease: { version: "v1.001", date: "19 Jul 2023" },
  projectUrl: "https://github.com/ateliertriay/bricolage",
  gFontsUrl: "https://fonts.google.com/specimen/Bricolage+Grotesque",
  creator: { name: "Mathieu Triay", url: "https://www.mathieutriay.com/" },
  summary: "Bricolage Grotesque is Mathieu Triay’s variable display sans, combining British grotesque and French lettering influences with weight, width, and optical size.",
  description: `Designed by London-based French designer Mathieu Triay and released on Google Fonts in 2023, Bricolage Grotesque brings together the sturdy mannerisms of British grotesques and the expressive attitude of mid-century French lettering. Originally forked from Jérémy Landes’s single-weight Mayenne Sans, the family channels influences ranging from early Penguin book covers to Roger Excoffon’s Antique Olive. Rather than sanding those references into a neutral neo-grotesque, Triay kept their friction intact to give the typeface an unmistakable human voice.

Anatomically, Bricolage Grotesque resists Swiss uniformity with slightly top-heavy weight distribution and deliberately quirky proportions. Mass gathers toward the upper arches and shoulders of lowercase glyphs, giving words an energetic, forward-moving cadence. Deep ink traps notch into stroke junctions—balanced by subtly flaring stems in lighter, condensed cuts to maintain visual weight—while sharp terminal cuts keep negative space crisp and active along the line.

Its defining strength is a three-axis variable design spanning weight (ExtraLight 200 to ExtraBold 800), width (75 to 100), and optical size (12 to 96). At smaller optical sizes, wider spacing and exaggerated ink traps lean toward a calmer contemporary sans; dialed up for headlines, the fit tightens, apertures close, and its display personality takes center stage. The family is upright-only, shipping without companion italics.

Bricolage Grotesque excels in posters, editorial mastheads, brand identities, packaging, and hero headlines where type carries the visual load. Because its distinctive details can feel busy in long reading or dense UI tables, it pairs best with a restrained sans-serif or rational serif for body copy. Released open-source with coverage across more than 400 languages—alongside case-sensitive forms, fractions, and lining figures—it handles varied headline hierarchies within a single file.`,
  fontFile: "/assets/fonts/bricolage-grotesque/glyphs-regular.woff2",
  glyphSource: "/assets/fonts/bricolage-grotesque/BricolageGrotesque.woff2",
  features: [
    { type: "axis", title: "Optical Size", axis: "opsz", text: "Optical", values: [12, 48, 96] },
    { type: "axis", title: "Width", axis: "wdth", text: "Grotesque", values: [75, 87.5, 100] },
    {
      type: "figures",
      title: "Figures",
      examples: [
        { text: "1234567890", label: "Proportional Lining (default)", options: { features: "normal" } },
        { text: "1234567890", label: "Tabular Lining: 'tnum'", options: { features: { tnum: 1 } } },
        { text: "1234567890", label: "Proportional Oldstyle: 'onum'", options: { features: { onum: 1 } } },
        { text: "1234567890", label: "Tabular Oldstyle: 'onum', 'tnum'", options: { features: { onum: 1, tnum: 1 } } },
        { text: "1/2 3/4", label: "Fractions: 'frac'", options: { features: { frac: 1 } } },
        { text: "123", reference: "H", label: "Numerators: 'numr'", options: { features: { numr: 1 } } },
        { text: "123", reference: "H", label: "Denominators: 'dnom'", options: { features: { dnom: 1 } } },
        { text: "123", reference: "H", label: "Subscripts: 'subs'", options: { features: { subs: 1 } } },
        { text: "123", reference: "H", label: "Scientific Inferiors: 'sinf'", options: { features: { sinf: 1 } } },
        { text: "123", reference: "H", label: "Superscripts: 'sups'", options: { features: { sups: 1 } } }
      ]
    },
    ordinals(["No."]),
    {
      type: "comparison",
      title: "Case Sensitive Forms",
      code: "font-feature-settings: 'case';",
      before: { features: { case: 0 } },
      after: { features: { case: 1 } },
      examples: ["H–H", "H—H"]
    }
  ]
};

export default typeface;
