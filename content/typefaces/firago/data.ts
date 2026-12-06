import { weights } from "@/content/weights";
import { ordinals, standardLigatures } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "firago",
  name: "FiraGO",
  dateAdded: "2018-10-23T14:56:49+02:00",
  category: "Sans-Serif",
  styles: 22,
  glyphCount: 4577,
  italic: true,
  smallcap: true,
  weights: weights(
    100,
    { weight: 200, name: "UltraLight" },
    { weight: 250, name: "ExtraLight" },
    300,
    { weight: 350, name: "Book" },
    400,
    500,
    { weight: 600, name: "SemiBold" },
    700,
    { weight: 800, name: "ExtraBold" },
    { weight: 900, name: "Heavy" }
  ),
  latestRelease: {
    version: "v1.001",
    date: "20 Mar 2018"
  },
  projectUrl: "https://github.com/bBoxType/FiraGO",
  creator: {
    name: "bBox Type",
    url: "https://bboxtype.com"
  },
  summary: "FiraGO is bBox Type’s multiscript humanist sans serif, extending the Fira family for wayfinding, maps, interfaces, and multilingual technical information.",
  description: `Commissioned by mapping and location-data company HERE Technologies and released in 2018 by Berlin studio bBox Type, FiraGO is an open-source successor to Mozilla’s Fira Sans that carries forward a humanist lineage stretching back to Erik Spiekermann’s FF Meta. Developed by Ralph du Carrois and Anja Meiners alongside specialist script designers, the project extended Fira Sans 4.3 to handle global cartography, wayfinding, and navigation displays where quick, unambiguous reading is critical. Released as an independent family under the SIL Open Font License, it can be installed alongside Fira Sans without conflict.

Inheriting the energetic humanist proportions of its predecessors, FiraGO trades the tight, enclosed shapes of neo-grotesques for wide, open apertures and clear character distinction. Subtle stroke modulation and angled terminals guide the eye cleanly across street names, coordinates, and compact data strings while keeping counters open at small sizes. Despite its engineering focus on legibility—supported by manual TrueType hinting across every script—it retains an approachable warmth in continuous reading.

FiraGO’s defining strength is its harmonized multiscript coverage, packing more than 4,500 glyphs into each style. Building on Fira Sans’s Latin Extended, IPA, Pan-African, Cyrillic Extended, and polytonic Greek character sets, it adds Arabic, Devanagari, Georgian, Hebrew, and Thai—respecting each script’s native stroke dynamics and optical weight rather than forcing them into Latin proportions. Available strictly in a normal width, the family spans an unusually broad weight spectrum, from experimental hairline cuts and Thin through Heavy, with matching italics throughout.

Built for digital maps, vehicular interfaces, and wayfinding, FiraGO excels in global software products, multilingual editorial platforms, and information-dense interfaces where consistent cross-script hierarchy matters. Its middle weights handle body copy and UI labels reliably while heavier cuts anchor headlines, and it pairs naturally with Fira Mono or Fira Code for technical content. Rounding out its toolkit are small caps, proportional and tabular figures in both lining and oldstyle, fractions, a slashed zero, and stylistic sets offering single-storey <em>a</em> and <em>g</em> alternates.`,
  fontFile: "/assets/fonts/firago/FiraGO-Regular.woff2",
  features: [
    standardLigatures(["ff", "ffi", "ffl", "fi", "fl"], { contextual: true }),
    {
      type: "comparison",
      title: "Discretionary Ligatures",
      code: "font-feature-settings: 'dlig';",
      before: { direction: "auto", features: { dlig: 0 } },
      after: { features: { dlig: 1 }, direction: "auto" },
      examples: ["וו", "יו"]
    },
    {
      type: "comparison",
      title: "Contextual Alternates",
      code: "font-feature-settings: 'calt';",
      before: { features: { calt: 0 } },
      after: { features: { calt: 1 } },
      examples: ["#&", "fb", "ΆΆ"]
    },
    {
      type: "figures",
      title: "Figures",
      options: { direction: "auto" },
      examples: [
        { text: "1234567890", label: "Proportional Lining (default)", options: { features: "normal" } },
        { text: "1234567890", label: "Tabular Lining: 'lnum', 'tnum'", options: { features: { lnum: 1, tnum: 1 } } },
        { text: "1234567890", label: "Proportional Oldstyle: 'onum'", options: { features: { onum: 1 } } },
        { text: "1234567890", label: "Tabular Oldstyle: 'onum', 'tnum'", options: { features: { onum: 1, tnum: 1 } } },
        { text: "1/2 3/4", label: "Fractions: 'frac'", options: { features: { frac: 1 } } },
        { text: "0", label: "Slashed Zero: 'zero'", options: { features: { zero: 1 } } },
        { text: "123", label: "Numerators: 'numr'", reference: "H", options: { features: { numr: 1 } } },
        { text: "123", label: "Denominators: 'dnom'", reference: "H", options: { features: { dnom: 1 } } },
        { text: "123", label: "Subscripts: 'subs'", reference: "H", options: { features: { subs: 1 } } },
        { text: "123", label: "Superscripts: 'sups'", reference: "H", options: { features: { sups: 1 } } }
      ]
    },
    ordinals(["3a", "4o", "No."]),
    {
      type: "comparison",
      title: "Stylistic Sets",
      code: "font-feature-settings: 'ss--';",
      examples: [
        { text: "ჯⱤ", label: "'ss01'", before: { features: { ss01: 0 } }, after: { features: { ss01: 1 } } },
        { text: "ƁꞍ", label: "'ss02'", before: { features: { ss02: 0 } }, after: { features: { ss02: 1 } } },
        { text: "&", label: "'ss03'", before: { features: { ss03: 0 } }, after: { features: { ss03: 1 } } },
        { text: "a", label: "'ss04'", before: { features: { ss04: 0 } }, after: { features: { ss04: 1 } } },
        { text: "g", label: "'ss05'", before: { features: { ss05: 0 } }, after: { features: { ss05: 1 } } },
        { text: "4", label: "'ss06'", before: { features: { ss06: 0 } }, after: { features: { ss06: 1 } } }
      ]
    },
    {
      type: "comparison",
      title: "Case Sensitive Forms",
      code: "font-feature-settings: 'case';",
      before: { features: { case: 0 } },
      after: { features: { case: 1 } },
      examples: ["()-[", "]`{}"]
    },
    {
      type: "comparison",
      title: "Capital Spacing",
      code: "font-feature-settings: 'cpsp';",
      before: { features: { cpsp: 0 }, size: "compact" },
      after: { features: { cpsp: 1 }, size: "compact" },
      examples: ["HAMBURG"]
    }
  ],
};

export default typeface;
