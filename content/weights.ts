import type { Weight } from "@/lib/content/types";

const standardNames = {
  100: "Thin",
  200: "Extra Light",
  300: "Light",
  400: "Regular",
  500: "Medium",
  600: "Semi Bold",
  700: "Bold",
  800: "Extra Bold",
  900: "Black"
} as const;

export function weights(...entries: (keyof typeof standardNames | Weight)[]): Weight[] {
  return entries.map((entry) =>
    typeof entry === "number" ? { weight: entry, name: standardNames[entry] } : entry
  );
}
