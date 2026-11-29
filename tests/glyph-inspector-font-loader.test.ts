import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";

import fc from "fast-check";
import { describe, expect, it, vi } from "vitest";

import { loadTypefaces } from "@/lib/content";
import {
  createGlyphInspectorFontLoader,
  type Font,
  type OpentypeRuntime,
  type Wawoff2Module
} from "@/lib/glyph-inspector-font-loader";

function createMockFont(): Font {
  return {
    numGlyphs: 42,
    unitsPerEm: 1000,
    glyphs: {
      get: vi.fn()
    },
    tables: {
      head: {
        xMax: 800,
        xMin: -20,
        yMax: 900,
        yMin: -200
      }
    }
  };
}

describe("glyph inspector font loader", () => {
  it("passes exactly the decompressed bytes to the OpenType parser", async () => {
    await fc.assert(fc.asyncProperty(fc.uint8Array(), async (bytes) => {
      // Sentinels make accidentally parsing the entire backing buffer observable.
      const backing = Uint8Array.of(0xff, ...bytes, 0xff);
      const view = backing.subarray(1, -1);
      for (const result of [view, Array.from(bytes), Uint8Array.from(bytes).buffer]) {
        const font = createMockFont();
        const compressed = new ArrayBuffer(8);
        const decompress = vi.fn(() => result);
        const fetchArrayBuffer = vi.fn(async () => compressed);
        const parse = vi.fn<OpentypeRuntime["parse"]>(() => font);
        const load = vi.fn();
        const loader = createGlyphInspectorFontLoader({
          getOpentype: () => ({ load, parse }),
          fetchArrayBuffer,
          getWoff2Module: () => ({ decompress }),
          setWoff2Module: vi.fn(),
          loadScript: vi.fn()
        });

        await expect(loader("/assets/fonts/test.woff2")).resolves.toBe(font);
        expect(load).not.toHaveBeenCalled();
        expect(fetchArrayBuffer).toHaveBeenCalledWith("/assets/fonts/test.woff2");
        expect(decompress).toHaveBeenCalledWith(compressed);
        expect(parse).toHaveBeenCalledExactlyOnceWith(expect.any(ArrayBuffer));
        const [parsed] = parse.mock.calls[0];
        expect(new Uint8Array(parsed)).toEqual(bytes);
      }
    }));
  });

  it("loads every catalog font with the shipped decoder and parser, sharing decoder initialization", async () => {
    const require = createRequire(import.meta.url);
    const opentype: OpentypeRuntime = require("../public/js/opentype.min.js");
    let module: Wawoff2Module | undefined;
    const loadScript = vi.fn(async (src: string) => {
      const onReady = module?.onRuntimeInitialized;
      // The vendored decoder exposes the browser's Module global as a CommonJS export in Node.
      const decoder: Wawoff2Module = require(path.join(process.cwd(), "public", src));
      module = decoder;
      if (!decoder.decompress) decoder.onRuntimeInitialized = onReady;
    });
    const load = createGlyphInspectorFontLoader({
      getOpentype: () => opentype,
      fetchArrayBuffer: async (url) => Uint8Array.from(await readFile(path.join("public", url))).buffer,
      loadScript,
      getWoff2Module: () => module,
      setWoff2Module: (value) => { module = value; }
    });

    await Promise.all(loadTypefaces().map(async ({ slug, fontFile, glyphCount }) => {
      const parsed = await load(fontFile);
      expect(parsed.numGlyphs, slug).toBe(glyphCount);
    }));
    expect(loadScript).toHaveBeenCalledTimes(1);
  });

  it("allows retrying initialization after a script load fails", async () => {
    const font = createMockFont();
    let module: Wawoff2Module | undefined;
    const loadScript = vi.fn()
      .mockRejectedValueOnce(new Error("Script unavailable"))
      .mockImplementationOnce(async () => {
        module = { ...module, decompress: () => new ArrayBuffer(8) };
        module.onRuntimeInitialized?.();
      });
    const loader = createGlyphInspectorFontLoader({
      getOpentype: () => ({ load: vi.fn(), parse: () => font }),
      fetchArrayBuffer: async () => new ArrayBuffer(8),
      loadScript,
      getWoff2Module: () => module,
      setWoff2Module: (value) => { module = value; }
    });

    await expect(loader("/assets/fonts/test.woff2")).rejects.toThrow("Script unavailable");
    await expect(loader("/assets/fonts/test.woff2")).resolves.toBe(font);
    expect(loadScript).toHaveBeenCalledTimes(2);
  });
});
