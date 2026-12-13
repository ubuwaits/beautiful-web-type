import { weights } from "@/content/weights";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "poppins",
  name: "Poppins",
  dateAdded: "2018-11-19",
  category: "Sans-Serif",
  styles: 18,
  glyphCount: 1060,
  italic: true,
  weights: weights(
    100,
    { weight: 200, name: "ExtraLight" },
    300,
    400,
    500,
    { weight: 600, name: "SemiBold" },
    700,
    { weight: 800, name: "ExtraBold" },
    900
  ),
  latestRelease: {
    version: "v4.004",
    date: "23 Jun 2020"
  },
  projectUrl: "https://github.com/itfoundry/Poppins",
  gFontsUrl: "https://fonts.google.com/specimen/Poppins",
  creator: {
    name: "Indian Type Foundry",
    url: "https://www.indiantypefoundry.com"
  },
  summary: "Poppins is Indian Type Foundry’s geometric sans serif for Latin and Devanagari, with circular forms and a broad weight range for interfaces and branding.",
  description: `Indian Type Foundry released Poppins in 2015. Jonny Pinhorn drew the Latin and Ninad Kale the Devanagari, developing the two scripts together as a geometric sans serif. Both use broad curves and a fairly even stroke weight.

In the Latin, the lowercase <em>o</em> comes close to a circle. Much the same shape appears in the bowls of the single-storey <em>a</em> and <em>g</em>. Set a word like <em>logo</em> and the repeated circles are particularly clear, interrupted by the straight stem of the <em>l</em> and the curve below the baseline.

Poppins spans nine weights from Thin to Black, with matching italics for the Latin. OpenType stylistic sets include a different construction of the <em>a</em>, alternate punctuation, and another ampersand. Changing just the <em>a</em> can make a noticeable difference in a short name.

The generous width gives Poppins a strong presence in bilingual signage, brand names, and short headings. It also means that a label with several round letters can take up considerable space. In a navigation bar, try the longest translated label before settling on a size.`,
  fontFile: "/assets/fonts/poppins/Poppins-Regular.woff2",
  features: [
    {
      type: "figures",
      title: "Figures",
      options: { direction: "auto", features: "normal" },
      examples: [{ text: "1234567890", label: "Proportional Lining (default)" }]
    },
    {
      type: "comparison",
      title: "Stylistic Sets",
      code: "font-feature-settings: 'ss--';",
      examples: [
        { text: "!?,.", label: "'ss01'", before: { features: { ss01: 0 } }, after: { features: { ss01: 1 } } },
        { text: "a", label: "'ss02'", before: { features: { ss02: 0 } }, after: { features: { ss02: 1 } } },
        { text: "&", label: "'ss03'", before: { features: { ss03: 0 } }, after: { features: { ss03: 1 } } },
        { text: "3692", label: "'ss04'", before: { features: { ss04: 0 } }, after: { features: { ss04: 1 } } }
      ]
    }
  ],
};

export default typeface;
