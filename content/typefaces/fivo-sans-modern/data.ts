import { weights } from "@/content/weights";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "fivo-sans-modern",
  name: "Fivo Sans Modern",
  dateAdded: "2019-01-03T18:38:04+01:00",
  category: "Display",
  styles: 10,
  glyphCount: 361,
  italic: true,
  weights: weights(400, 500, 700, { weight: 800, name: "Heavy" }, { weight: 900, name: "Extra Black" }),
  latestRelease: {
    version: "v1.0",
    date: "5 Jul 2017"
  },
  projectUrl: "https://www.behance.net/gallery/54442585/FIvo-Sans-Modern-Typeface",
  creator: {
    name: "Alex Slobzheninov",
    url: "https://www.behance.net/slobzheninov"
  },
  summary: "Fivo Sans Modern turns deep ink traps into graphic details, with five weights and matching obliques for posters, mastheads, and expressive display typography.",
  description: `Designed by Alexander Slobzheninov and released in 2017, Fivo Sans Modern is the display counterpart to his Swiss-inspired neo-grotesque, Fivo Sans. Where the primary family pursues the restrained neutrality of the International Typographic Style, Fivo Sans Modern drops that quiet reserve to turn a functional print device into an overt graphic feature. Taking the rational structure of a mid-century grotesque, it recalibrates the letterforms for the immediate impact demanded by contemporary headlines, posters, and logotypes.

Beneath its sharp detailing, the typeface retains the disciplined neo-grotesque proportions of Fivo Sans—sturdy stems, flat terminal cuts, and a balanced, compact silhouette. What transforms its texture is how aggressively negative space breaks into the strokes. Deep angular cutouts slice into stroke junctions across characters like <em>M</em>, <em>W</em>, <em>A</em>, <em>n</em>, and <em>r</em>, interrupting dense letterforms with sharp wedges of white space so heavy titles stay crisp and rhythmic rather than feeling blocky.

Its defining feature is an oversized, unapologetic use of ink traps. Historically carved into small newsprint and telephone directory types to absorb ink bleed invisibly, those notches are scaled up here to be seen clearly at display sizes. Spanning five weights—Regular, Medium, Bold, Heavy, and Extra Black—each with a matching oblique, the family intensifies those cutouts as stroke mass grows, giving the Heavy and Extra Black cuts a chiseled, architectural presence.

Fivo Sans Modern excels in posters, editorial banners, logotypes, covers, packaging, and prominent web headings where scale lets its notched junctions anchor the layout. Because those oversized cutouts become distracting in long paragraphs, it pairs naturally with the unadorned text weights of Fivo Sans for body copy and interface labels. Released under the SIL Open Font License, its 10 static styles include 358 characters per weight, providing broad Latin language coverage across print and screen.`,
  familyFaces: [
    "Fivo Sans"
  ],
  fontFile: "/assets/fonts/fivo-sans-modern/fivosansmodern-regular.woff2",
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
