import { weights } from "@/content/weights";
import { ordinals, standardLigatures } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "cooper-hewitt",
  name: "Cooper Hewitt",
  dateAdded: "2018-10-15",
  category: "Sans-Serif",
  styles: 14,
  glyphCount: 561,
  italic: true,
  weights: weights(
    { weight: 200, name: "Thin" },
    300,
    { weight: 400, name: "Book" },
    500,
    { weight: 600, name: "SemiBold" },
    700,
    { weight: 900, name: "Heavy" }
  ),
  latestRelease: {
    version: "v1.0",
    date: "16 Jun 2014"
  },
  projectUrl: "https://www.cooperhewitt.org/open-source-at-cooper-hewitt/cooper-hewitt-the-typeface-by-chester-jenkins/",
  creator: {
    name: "Chester Jenkins",
    url: "https://vllg.com/constellation"
  },
  summary: "Cooper Hewitt is Chester Jenkins’s geometric sans serif for the Smithsonian Design Museum, with seven weights and obliques for signage, text, and headings.",
  description: `Commissioned in 2014 by Pentagram for the reinvention of the Cooper Hewitt, Smithsonian Design Museum, Cooper Hewitt is a contemporary sans-serif drawn by Chester Jenkins. Initially invited to adapt his earlier typeface, Galaxie Polaris Condensed, Jenkins instead drafted the entire family from scratch, keeping only its underlying framework for letter widths and stem weights. Rooted in the American industrial vernacular yet calibrated for modern screens, it was built to unite physical signage, print, and digital platforms under one clear public voice.

Anatomically, Cooper Hewitt occupies a middle ground between strict geometry and utilitarian architectural signage. Its modified-geometric curves flatten subtly across arches and shoulders rather than following rigid circles, giving the letterforms a sturdy, upright posture. Wide, open apertures keep interior counters clear, while clean horizontal and vertical terminal cuts lock characters into a crisp, even rhythm. Set in running text, its generous proportions and balanced stroke weight produce an open, legible texture.

What sets Cooper Hewitt apart is its steady poise across seven weights—from a sharp Thin to a solid Heavy—each paired with a matching oblique. It avoids the calligraphic quirks of a humanist sans while steering clear of the detached anonymity common to mid-century corporate grotesques. That discipline allows it to command space across museum façades and vitrines without turning rigid or heavy-handed in smaller captions.

Cooper Hewitt excels in institutional branding, wayfinding, editorial headlines, and clean user interfaces. Its middle weights handle UI labels and short-form reading reliably, while the extreme weights anchor large display work; it functions seamlessly as a self-contained family or paired with a classic serif. In a rare move for a custom museum identity, the institution made both the finished fonts and their underlying design source files publicly available.`,
  fontFile: "/assets/fonts/cooper-hewitt/CooperHewitt-Book.woff2",
  features: [
    standardLigatures(["fi", "fl"], { contextual: true }),
    {
      type: "figures",
      title: "Figures",
      options: { direction: "auto" },
      examples: [
        { text: "1234567890", label: "Tabular Lining (default)", options: { features: "normal" } },
        { text: "1/2 3/4", label: "Fractions: 'frac'", options: { features: { frac: 1 } } }
      ]
    },
    ordinals(["3a", "4o"]),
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
