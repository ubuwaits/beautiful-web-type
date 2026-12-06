import { weights } from "@/content/weights";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "fivo-sans",
  name: "Fivo Sans",
  dateAdded: "2019-01-03T18:38:04+01:00",
  category: "Sans-Serif",
  styles: 14,
  glyphCount: 361,
  italic: true,
  weights: weights(100, 300, 400, 500, 700, { weight: 800, name: "Heavy" }, 900),
  latestRelease: {
    version: "v1.0",
    date: "30 Jun 2017"
  },
  projectUrl: "https://www.behance.net/gallery/53653425/Fivo-Sans-Free-Font-Family",
  creator: {
    name: "Alex Slobzheninov",
    url: "https://www.behance.net/slobzheninov"
  },
  summary: "Fivo Sans is Alex Slobzheninov’s Swiss-inspired neo-grotesque, with seven weights and obliques for restrained editorial layouts, posters, and interface text.",
  description: `Designed by Alexander Slobzheninov and released in 2017, Fivo Sans is an open-source neo-grotesque inspired by the mid-century International Typographic Style. Guided by Slobzheninov’s pragmatic aim to make the family “Swiss enough,” it draws on the restrained, objective heritage of classics like Univers and Neue Haas Grotesk. Rather than replicating hot-metal quirks, it adapts that clean, neutral aesthetic into a multi-purpose family built for contemporary digital and print design.

Anatomically, Fivo Sans favors evenness and restraint over calligraphic flair. Near-monolinear strokes, tight inward-curving apertures, and terminals sheared flush along the horizontal and vertical axes give words a compact, orderly rhythm. In running text, a generous x-height and clear interior counters prevent crowding at small sizes, producing a smooth, even grey texture that stays out of the way of the content.

Its main strength is dependable neutrality backed by a complete, evenly stepped weight spectrum. Spanning seven weights—Thin, Light, Regular, Medium, Bold, Heavy, and Black—with matching obliques for every cut, it serves as a cohesive open-source alternative to commercial neo-grotesques like Helvetica. While Slobzheninov later released an expressive display companion, Fivo Sans Modern, defined by oversized ink traps, the original family stays committed to unadorned clarity.

Fivo Sans excels in brand systems, editorial layouts, web and app interfaces, logotypes, and posters where clear hierarchy matters more than overt personality. Its middle weights handle body copy and UI labels reliably while Heavy and Black anchor headlines and signage; it pairs naturally with Fivo Sans Modern for punchier titles or with a warmer serif for editorial contrast. Released under the SIL Open Font License with 358 glyphs per weight, it provides broad Latin language support across its 14 static styles.`,
  familyFaces: [
    "Fivo Sans Modern"
  ],
  fontFile: "/assets/fonts/fivo-sans/fivosans-regular.woff2",
  features: [
    {
      type: "figures",
      title: "Figures",
      options: { direction: "auto", features: "normal" },
      examples: [{ text: "1234567890", label: "Proportional Lining (default)" }]
    },
    {
      type: "comparison",
      title: "Stylistic Alternates",
      code: "font-feature-settings: 'salt';",
      before: { features: { salt: 0 } },
      after: { features: { salt: 1 } },
      examples: [{ text: "a", label: "'salt'" }]
    }
  ],
};

export default typeface;
