import fc from "fast-check";
import { describe, expect, it } from "vitest";

import font from "@/content/typefaces/mioya/data";
import { loadTypefaces } from "@/lib/content";

describe("content validation", () => {
  it("requires glyph font assets referenced by content", () => {
    expect(() => loadTypefaces([{ ...font, fontFile: "/assets/fonts/missing.woff" }]))
      .toThrow('Expected "fontFile" asset to exist');
  });

  it("rejects a slug that collides with a reserved route", () => {
    expect(() => loadTypefaces([{ ...font, slug: "serif" }])).toThrow("collides with a reserved route");
  });

  it("resolves family faces anywhere in the catalog and rejects a missing member", () => {
    const family = fc.uniqueArray(fc.nat(), { minLength: 2, maxLength: 8 });
    fc.assert(fc.property(family, (ids) => {
      const names = ids.map((id) => `Face ${id}`);
      const catalog = ids.map((id, index) => ({
        ...font,
        slug: `face-${id}`,
        name: names[index],
        familyFaces: names.filter((name) => name !== names[index])
      }));
      expect(() => loadTypefaces(catalog)).not.toThrow();
      expect(() => loadTypefaces(catalog.slice(1))).toThrow(`Missing family face "${names[0]}"`);
    }));
  });
});
