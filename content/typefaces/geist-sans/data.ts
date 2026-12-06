import { weights } from "@/content/weights";
import { ordinals, standardLigatures } from "@/content/comparisons";
import type { TypefaceData } from "@/lib/content/types";

const typeface: TypefaceData = {
  slug: "geist-sans",
  name: "Geist Sans",
  dateAdded: "2026-11-03T19:50:13+01:00",
  category: "Sans-Serif",
  styles: "Variable",
  glyphCount: 975,
  italic: true,
  weights: weights(100, 200, 300, 400, 500, 600, 700, 800, 900),
  latestRelease: { version: "v1.9.0", date: "30 Oct 2026" },
  projectUrl: "https://github.com/vercel/geist-font",
  gFontsUrl: "https://fonts.google.com/specimen/Geist",
  creator: { name: "Vercel & Basement Studio", url: "https://vercel.com/font" },
  summary: "Geist Sans is Vercel and Basement Studio’s Swiss-inspired sans serif, with variable weights, italics, and stylistic alternatives for interfaces and headlines.",
  description: `Commissioned by Vercel in collaboration with Argentine design practice Basement Studio—with contributions from Andrés Briganti, Mateo Zaragoza, and Vercel’s design team—Geist Sans was introduced in late 2023 to anchor the company’s product ecosystem. Drawing on Swiss modernist typography and mid-century grotesques like Univers alongside contemporary references such as Inter, Suisse International, and ABC Diatype, it translates that systematic discipline to modern software platforms, developer tools, and technical documentation.

Built on a low-contrast neo-grotesque skeleton, the typeface pairs a generous x-height with short descenders and compact extenders so lowercase text holds a clear, steady presence inside buttons, cards, and data tables. Its proportions balance geometric clarity with the varied widths of a proportional grotesque. Crisp terminals, controlled stroke junctions, and subtle angular cuts on select elbows and descender strokes give running text an even, precise texture without feeling sterile.

Geist Sans stands out for its breadth and fine-grained customizability across interface hierarchies. Spanning nine named weights continuously from Thin (100) to Black (900)—with companion italics across all styles—it ships with eleven OpenType stylistic sets. Those alternates let designers reshape letters like <em>a</em>, <em>l</em>, <em>R</em>, <em>I</em>, and <em>G</em>, switch to round dots, and tune arrows, numerals, and punctuation to sharpen headings or clarify dense UI strings.

The family excels in developer tooling, dashboards, web applications, and documentation where calm legibility needs to stay out of the way of complex content. It pairs seamlessly with Geist Mono—and shares an identical x-height and cap height with Geist Pixel and Geist Serif, allowing UI text, code, and display headlines to mix evenly on the same line. Released under the SIL Open Font License and distributed on Google Fonts as Geist, it includes proportional and tabular figures alongside extensive Latin, Cyrillic, and Vietnamese coverage spanning more than 500 languages.`,
  fontFile: "/assets/fonts/geist-sans/Geist.woff2",
  features: [
    standardLigatures(["ff", "fi", "fl", "tt", "->", "<->"]),
    {
      type: "comparison", title: "Discretionary Ligatures", code: "font-feature-settings: 'dlig';",
      before: { features: { dlig: 0 } }, after: { features: { dlig: 1 } }, examples: ["AI", "UI"]
    },
    {
      type: "figures", title: "Figures",
      examples: [
        { text: "1234567890", label: "Proportional Lining (default)", options: { features: "normal" } },
        { text: "1234567890", label: "Tabular Lining: 'tnum'", options: { features: { tnum: 1 } } },
        { text: "1/2 3/4", label: "Fractions: 'frac'", options: { features: { frac: 1 } } },
        { text: "123", reference: "H", label: "Numerators: 'numr'", options: { features: { numr: 1 } } },
        { text: "123", reference: "H", label: "Denominators: 'dnom'", options: { features: { dnom: 1 } } },
        { text: "123", reference: "H", label: "Superscripts: 'sups'", options: { features: { sups: 1 } } },
        { text: "123", reference: "H", label: "Subscripts: 'subs'", options: { features: { subs: 1 } } }
      ]
    },
    ordinals(["3a", "4o", "No."]),
    {
      type: "comparison", title: "Stylistic Sets", code: "font-feature-settings: 'ss--';",
      before: { features: "normal" },
      examples: [
        { text: "a", label: "'ss01' · No tail a", after: { features: { ss01: 1 } } },
        { text: "a", label: "'ss02' · Alternate a", after: { features: { ss02: 1 } } },
        { text: "l", label: "'ss03'", after: { features: { ss03: 1 } } },
        { text: "R", label: "'ss04'", after: { features: { ss04: 1 } } },
        { text: "I", label: "'ss05'", after: { features: { ss05: 1 } } },
        { text: "G", label: "'ss06'", after: { features: { ss06: 1 } } },
        { text: "↑→↓", label: "'ss07'", after: { features: { ss07: 1 } } },
        { text: "ijÄ", label: "'ss08' · Rounded dots", after: { features: { ss08: 1 } } },
        { text: "01", label: "'ss09'", after: { features: { ss09: 1 } } },
        { text: "({[]})", label: "'ss10' · Enclosing shapes", after: { features: { ss10: 1 } } },
        { text: "AI v0", label: "'ss11' · Contextual brand styles", before: { features: { dlig: 0 } }, after: { features: { dlig: 0, ss11: 1 } } }
      ]
    }
  ]
};

export default typeface;
