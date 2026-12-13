import { weights } from "@/content/weights";
import { ordinals, standardLigatures } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "messapia",
  name: "Messapia",
  dateAdded: "2020-05-23T22:24:20+02:00",
  category: "Display",
  styles: 2,
  glyphCount: 348,
  weights: weights(400, 700),
  latestRelease: {
    version: "v1.000",
    date: "1 Apr 2024"
  },
  projectUrl: "https://www.collletttivo.it/typefaces/messapia",
  creator: {
    name: "Luca Marsano",
    url: "http://www.shuluq.com"
  },
  summary: "Messapia is a display family with sharp contrasts and inscriptional details, lending a chiseled texture to posters, cultural identities, and editorial titles.",
  description: `Luca Marsano designed Messapia for Collletttivo as a pair of display faces. Switching from Regular to Bold changes almost everything about the lettering, right down to the construction of the lowercase.

Regular draws on a nineteenth-century serif. The round letters are unusually wide, with fine horizontal strokes and sharply pointed serifs. In the lowercase <em>g</em>, a small upper bowl connects to a broad, flat loop. The short tail of the capital <em>Q</em> doubles back below the baseline.

Bold is a heavy, extended sans serif. The serifs disappear, the difference between thick and thin strokes diminishes, and the <em>g</em> becomes a single-storey form. The two styles share a preference for wide letters, particularly apparent in the capitals.

On a poster, the change in design can mark a division between an event name and a venue, even when both lines are set at the same size. In a masthead, try setting one word in each style. Allow for the extra width of Bold when deciding where to break the line.`,
  fontFile: "/assets/fonts/messapia/Messapia-Regular.woff2",
  features: [
    standardLigatures(["ff", "fi", "fl"], { contextual: true }),
    {
      type: "comparison",
      title: "Discretionary Ligatures",
      code: "font-feature-settings: 'dlig';",
      before: { features: { dlig: 0 } },
      after: { features: { dlig: 1 } },
      examples: ["fh"]
    },
    {
      type: "figures",
      title: "Figures",
      options: { direction: "auto" },
      examples: [
        { text: "1234567890", label: "Proportional Lining (default)", options: { features: "normal" } },
        { text: "1/2 3/4", label: "Fractions: 'frac'", options: { features: { frac: 1 } } },
        { text: "123", label: "Superscripts: 'sups'", reference: "H", options: { features: { sups: 1 } } }
      ]
    },
    ordinals(["3a", "4o"])
  ],
};

export default typeface;
