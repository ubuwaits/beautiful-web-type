import { weights } from "@/content/weights";
import { ordinals, standardLigatures } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "archivo-black",
  name: "Archivo Black",
  dateAdded: "2018-10-19",
  category: "Sans-Serif",
  styles: 2,
  glyphCount: 796,
  italic: true,
  weights: weights(400),
  latestRelease: {
    version: "v1.101",
    date: "17 Sep 2018"
  },
  projectUrl: "https://github.com/Omnibus-Type/ArchivoBlack",
  gFontsUrl: "https://fonts.google.com/specimen/Archivo+Black",
  creator: {
    name: "Omnibus-Type",
    url: "https://www.omnibus-type.com"
  },
  summary: "Archivo Black is a heavy display sans serif by Omnibus-Type, with dense strokes and compact counters for posters, packaging, and prominent web headings.",
  description: `Designed by Héctor Gatti for the Omnibus-Type foundry in Buenos Aires, Archivo Black is a grotesque display typeface cast as the heaviest voice of the Archivo family. Drawing on late nineteenth-century American gothic wood and lead types from industrial broadsides and packaging labels, it trades quiet restraint for immediate visual gravity. Built specifically for high-contrast titles and highlights, it translates utilitarian poster lettering into a crisp digital display face.

At this level of density, legibility depends on how carefully negative space is managed. The interior counters of letters like <em>a</em>, <em>e</em>, and <em>o</em> are compact yet cleanly carved, preserving enough openness to keep words readable instead of clogging up at smaller display sizes. Horizontally sheared terminals align flush against the baseline and x-height, allowing adjacent characters to lock tightly together into solid, structured bands with a steady horizontal rhythm.

What sets Archivo Black apart from more stylized ultra-bold faces is its plainspoken, workmanlike discipline. Rather than leaning on exaggerated quirks or decorative flourishes, it earns its presence through sturdy grotesque proportions, subtle optical thinning at tight stroke junctions, and consistent spacing. Offered as a dedicated single-weight cut, every glyph is tuned strictly for maximum visual mass rather than stretched to serve extended reading.

Archivo Black excels wherever heavy typography needs to anchor a layout—editorial banners, posters, hero headlines, packaging, and short graphic callouts. It performs best in brief phrases at large sizes, pairing seamlessly with the text weights of Archivo and Archivo Narrow for body copy and captions, or creating strong contrast alongside a lighter humanist serif. Released under the SIL Open Font License with extensive multilingual Latin coverage, it serves as a dependable display workhorse across print and screen.`,
  familyFaces: [
    "Archivo"
  ],
  fontFile: "/assets/fonts/archivo-black/ArchivoBlack-Regular.woff2",
  features: [
    standardLigatures(["ff", "fi", "fl", "ffi", "ffl"], { contextual: true }),
    {
      type: "figures",
      title: "Figures",
      options: { direction: "auto" },
      examples: [
        { text: "1234567890", label: "Tabular Lining (default)", reference: "H", options: { features: "normal" } },
        { text: "1234567890", label: "Tabular Oldstyle: 'onum'", reference: "H", options: { features: { onum: 1 } } },
        { text: "1/2 3/4", label: "Fractions: 'frac'", options: { features: { frac: 1 } } },
        { text: "0", label: "Slashed Zero: 'zero'", reference: "H", options: { features: { zero: 1 } } },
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
      title: "Stylistic Alternates",
      code: "font-feature-settings: 'salt';",
      before: { features: { salt: 0 } },
      after: { features: { salt: 1 } },
      examples: [{ text: "&", label: "'salt'" }]
    },
    {
      type: "comparison",
      title: "Case Sensitive Forms",
      code: "font-feature-settings: 'case';",
      before: { features: { case: 0 } },
      after: { features: { case: 1 } },
      examples: ["9-¡­", "¿‑–—"]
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
