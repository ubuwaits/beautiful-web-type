import type { FontFeature } from "@/lib/content/types";

type Comparison = Extract<FontFeature, { type: "comparison" }>;

export function ordinals(examples: Comparison["examples"]): Comparison {
  return {
    type: "comparison",
    title: "Ordinals",
    code: "font-feature-settings: 'ordn';",
    before: { features: { ordn: 0 } },
    after: { features: { ordn: 1 } },
    examples
  };
}

export function standardLigatures(
  examples: Comparison["examples"],
  { contextual = false }: { contextual?: boolean } = {}
): Comparison {
  return {
    type: "comparison",
    title: "Standard Ligatures",
    code: "font-feature-settings: 'liga';",
    before: { features: { liga: 0 } },
    after: { features: contextual ? { liga: 1, clig: 1 } : { liga: 1 } },
    examples
  };
}
