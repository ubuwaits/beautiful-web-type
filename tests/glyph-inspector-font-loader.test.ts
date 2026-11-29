import fc from "fast-check";
import { describe, expect, it, vi } from "vitest";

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

  it("shares WOFF2 initialization across concurrent loads", async () => {
    const font = createMockFont();
    const parse = vi.fn().mockReturnValue(font);
    const fetchArrayBuffer = vi.fn().mockResolvedValue(new ArrayBuffer(8));
    const decompress = vi.fn().mockImplementation((fontData: ArrayBuffer) => new Uint8Array(fontData));
    const loadScript = vi.fn(async () => {
      await Promise.resolve(); // Let both requests start before the runtime is ready.
      woff2Module = { ...woff2Module, decompress };
      woff2Module.onRuntimeInitialized?.();
    });
    let woff2Module: Wawoff2Module | undefined;

    const loader = createGlyphInspectorFontLoader({
      getOpentype: () =>
        ({
          load: vi.fn(),
          parse
        }) as OpentypeRuntime,
      fetchArrayBuffer,
      loadScript,
      getWoff2Module: () => woff2Module,
      setWoff2Module: (module) => {
        woff2Module = module;
      }
    });

    await Promise.all([
      loader("/assets/fonts/test-a.woff2"),
      loader("/assets/fonts/test-b.woff2")
    ]);

    expect(loadScript).toHaveBeenCalledExactlyOnceWith("/js/wawoff2-decompress.js");
    expect(fetchArrayBuffer).toHaveBeenCalledTimes(2);
    expect(parse).toHaveBeenCalledTimes(2);
    expect(decompress).toHaveBeenCalledTimes(2);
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
