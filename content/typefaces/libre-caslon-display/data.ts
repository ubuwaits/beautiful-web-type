import { weights } from "@/content/weights";
import { ordinals, standardLigatures } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "libre-caslon-display",
  name: "Libre Caslon Display",
  dateAdded: "2026-11-02T21:02:14+01:00",
  category: "Display",
  styles: 1,
  glyphCount: 551,
  weights: weights(400),
  latestRelease: { version: "v1.002", date: "25 Jul 2016" },
  projectUrl: "https://github.com/impallari/Libre-Caslon-Display",
  gFontsUrl: "https://fonts.google.com/specimen/Libre+Caslon+Display",
  creator: { name: "Impallari & Fuenzalida", url: "https://github.com/impallari/Libre-Caslon-Display" },
  summary: "Libre Caslon Display is a high-contrast interpretation of Caslon’s English Old Style, with fine hairlines and sharp serifs for large editorial titles.",
  description: `Pablo Impallari and Rodrigo Fuenzalida drew Libre Caslon Display for the large type on a book jacket or title page. It shares its origins in William Caslon’s eighteenth-century English types with Libre Caslon Text, but the two designs look quite different at the same size.

In Display, the lowercase sits lower against the capitals and the tall ascenders stand well above the round letters. The sides of the <em>o</em> are dark and full, thinning to a hairline at the top and bottom. Fine, pointed serifs extend well beyond the stems of the capitals.

The family consists of one upright Regular. Discretionary ligatures and an alternate capital <em>A</em> offer ways to refine a particular title. Oldstyle figures bring the varying heights of the lowercase into a date or an edition number.

The fine strokes need room to register, particularly in reversed type or over a photograph. For a literary magazine, Display works well in the masthead and feature titles, with Libre Caslon Text taking over for the byline, standfirst, and article.`,
  familyFaces: ["Libre Caslon Text", "Libre Caslon Condensed"],
  fontFile: "/assets/fonts/libre-caslon-display/LibreCaslonDisplay-Regular.woff2",
  features: [
    standardLigatures(["ff", "fi", "fl", "ffi", "ffl"]),
    {
      type: "comparison", title: "Discretionary Ligatures", code: "font-feature-settings: 'dlig';",
      before: { features: { dlig: 0 } }, after: { features: { dlig: 1 } }, examples: ["cp", "ct", "et", "sp", "st"]
    },
    {
      type: "figures", title: "Figures",
      examples: [
        { text: "1234567890", label: "Proportional Lining (default)", options: { features: "normal" } },
        { text: "1234567890", label: "Proportional Oldstyle: 'onum'", options: { features: { onum: 1 } } },
        { text: "1/2 3/4", label: "Fractions: 'frac'", options: { features: { frac: 1 } } },
        { text: "123", reference: "H", label: "Numerators: 'numr'", options: { features: { numr: 1 } } },
        { text: "123", reference: "H", label: "Denominators: 'dnom'", options: { features: { dnom: 1 } } },
        { text: "123", reference: "H", label: "Scientific Inferiors: 'sinf'", options: { features: { sinf: 1 } } },
        { text: "123", reference: "H", label: "Superscripts: 'sups'", options: { features: { sups: 1 } } }
      ]
    },
    ordinals(["3a", "4o"]),
    {
      type: "comparison", title: "Stylistic Set 01", code: "font-feature-settings: 'ss01';",
      before: { features: { ss01: 0 } }, after: { features: { ss01: 1 } }, examples: ["A"]
    }
  ]
};

export default typeface;
