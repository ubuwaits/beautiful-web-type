import { weights } from "@/content/weights";
import { standardLigatures } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "familjen-grotesk",
  name: "Familjen Grotesk",
  dateAdded: "2026-10-31T21:18:48+01:00",
  category: "Sans-Serif",
  styles: "Variable",
  glyphCount: 698,
  italic: true,
  weights: weights(400, 500, 600, 700),
  latestRelease: { version: "v2.002", date: "17 Jun 2023" },
  projectUrl: "https://github.com/Familjen-Sthlm/Familjen-Grotesk",
  gFontsUrl: "https://fonts.google.com/specimen/Familjen+Grotesk",
  creator: { name: "Familjen STHLM", url: "https://familjen.se" },
  summary: "Familjen Grotesk is a variable sans serif from Stockholm, with prominent ink traps and matching italics for interfaces, editorial headings, and identities.",
  description: `Created by the Stockholm design and branding agency Familjen STHLM—led by type designer Kristian Möller alongside Anders Wikström, Jonas Bäckman, Matilda Gysing, and Örjan Nordling—Familjen Grotesk began as the studio’s own identity typeface before its public open-source release. Built to work across both display and text, it draws on the early twentieth-century grotesque tradition while deliberately moving away from the strict neutrality of standard corporate sans-serifs like Helvetica or Roboto.

Structurally, Familjen Grotesk rests on a classic grotesque foundation: low stroke contrast, a large x-height, sturdy uppercase letters, and closed apertures. Its slightly narrow proportions keep lines compact and cohesive, giving words a tight, grounded silhouette. Subtle departures soften that formal skeleton—most notably softly curved stems that cut off straight at the baseline, paired with approachable single-storey forms for <em>a</em> and <em>g</em>.

Its signature feature is a set of prominent ink traps notched into its stroke junctions. Historically an invisible print measure to keep ink from pooling, these cutouts pull double duty here: at caption and interface sizes they open up tight joints for clearer legibility, while at display sizes they stand out as crisp graphic cuts. Combined with quirky details like an unusually wide, square <em>w</em>, they give the typeface a sharp contemporary edge without tipping into novelty.

Familjen Grotesk excels in editorial headlines, brand identities, posters, packaging, and short-to-medium interface copy, though its expressive details can feel distracting in very long-form reading. Shipped as a variable font spanning four weights from Regular to Bold with matching italics, it adapts smoothly across responsive layouts and pairs easily with calmer body sans-serifs or understated serifs. Released under the SIL Open Font License with extensive Latin coverage across more than 400 languages, it offers a lively alternative to default screen grotesques.`,
  fontFile: "/assets/fonts/familjen-grotesk/FamiljenGrotesk.woff2",
  features: [
    standardLigatures(["ff", "fi", "fl", "ffi", "ffl"]),
    {
      type: "figures",
      title: "Figures",
      examples: [
        { text: "1234567890", label: "Tabular Lining (default)", options: { features: "normal" } },
        { text: "1234567890", label: "Proportional Lining: 'pnum'", options: { features: { pnum: 1 } } },
        { text: "1/2 3/4", label: "Fractions: 'frac'", options: { features: { frac: 1 } } },
        { text: "0", label: "Slashed Zero: 'zero'", options: { features: { zero: 1 } } },
        { text: "123", reference: "H", label: "Numerators: 'numr'", options: { features: { numr: 1 } } },
        { text: "123", reference: "H", label: "Denominators: 'dnom'", options: { features: { dnom: 1 } } },
        { text: "123", reference: "H", label: "Subscripts: 'subs'", options: { features: { subs: 1 } } },
        { text: "123", reference: "H", label: "Scientific Inferiors: 'sinf'", options: { features: { sinf: 1 } } },
        { text: "123", reference: "H", label: "Superscripts: 'sups'", options: { features: { sups: 1 } } }
      ]
    },
    {
      type: "comparison",
      title: "Stylistic Sets",
      code: "font-feature-settings: 'ss--';",
      examples: [
        { text: "•", label: "'ss02'", after: { features: { ss02: 1 } } },
        { text: "®", label: "'ss05'", after: { features: { ss05: 1 } } }
      ]
    },
    {
      type: "comparison",
      title: "Case Sensitive Forms",
      code: "font-feature-settings: 'case';",
      before: { features: { case: 0 } },
      after: { features: { case: 1 } },
      examples: ["(H)", "¿¡", "«A»"]
    }
  ]
};

export default typeface;
