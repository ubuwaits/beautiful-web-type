import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { tmpdir } from "node:os";

import fc from "fast-check";
import { describe, expect, it } from "vitest";

import { loadTypefaces } from "@/lib/content";
import type { TypefaceData } from "@/lib/content/types";

const font: TypefaceData = {
  slug: "test-sans",
  name: "Test Sans",
  dateAdded: "2024-01-01",
  category: "Sans-Serif",
  styles: 2,
  glyphCount: 123,
  weights: [{ weight: 400, name: "Regular" }],
  latestRelease: { version: "v1.0", date: "1 Jan 2024" },
  projectUrl: "https://example.com/test-sans",
  creator: { name: "Example Foundry", url: "https://example.com" },
  summary: "A sans serif for testing content validation.",
  description: "Example typeface",
  features: [{ type: "comparison", title: "Ligatures", examples: ["fi"] }],
  fontFile: "/assets/fonts/test.woff"
};

function createContentRoot(): string {
  const root = mkdtempSync(path.join(tmpdir(), "beautiful-web-type-content-"));
  const fontsDir = path.join(root, "public", "assets", "fonts");
  mkdirSync(fontsDir, { recursive: true });
  writeFileSync(path.join(fontsDir, "test.woff"), "font-data\n");
  return root;
}

describe("content validation", () => {
  it("loads font metadata and feature examples from typed modules", () => {
    const root = createContentRoot();
    try {
      const [typeface] = loadTypefaces([font], path.join(root, "public"));
      expect(typeface?.glyphCount).toBe(123);
      expect(typeface?.features).toBe(font.features);
      expect(typeface.fontFile).toBe(font.fontFile);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  it("requires glyph font assets referenced by content", () => {
    const root = createContentRoot();
    try {
      expect(() => loadTypefaces([{ ...font, fontFile: "/assets/fonts/missing.woff" }], path.join(root, "public"))).toThrow(
        'Expected "fontFile" asset to exist'
      );
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  it("rejects a slug that collides with a reserved route", () => {
    const root = createContentRoot();
    try {
      expect(() => loadTypefaces([{ ...font, slug: "serif" }], path.join(root, "public")))
        .toThrow("collides with a reserved route");
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  it("resolves family faces anywhere in the catalog and rejects a missing member", () => {
    const root = createContentRoot();
    const publicDir = path.join(root, "public");
    const family = fc.uniqueArray(fc.nat(), { minLength: 2, maxLength: 8 });
    try {
      fc.assert(fc.property(family, (ids) => {
        const names = ids.map((id) => `Face ${id}`);
        const catalog = ids.map((id, index) => ({
          ...font,
          slug: `face-${id}`,
          name: names[index],
          familyFaces: names.filter((name) => name !== names[index])
        }));
        expect(loadTypefaces(catalog, publicDir).map((face) => face.familyFaces))
          .toEqual(catalog.map((face) => face.familyFaces));
        expect(() => loadTypefaces(catalog.slice(1), publicDir)).toThrow(`Missing family face "${names[0]}"`);
      }));
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
});
