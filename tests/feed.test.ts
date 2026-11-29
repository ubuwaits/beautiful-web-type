import fc from "fast-check";
import { describe, expect, it } from "vitest";
import { buildAtomFeedXml } from "@/lib/feed";
import type { Typeface } from "@/lib/content/types";

const font: Typeface = {
  slug: "test-font",
  name: "Test Font",
  dateAdded: "2026-11-04T09:47:24+01:00",
  category: "Serif",
  categorySlug: "serif",
  styles: 1,
  glyphCount: 100,
  weights: [{ name: "Regular", weight: 400 }],
  latestRelease: { version: "1.0", date: "1 Nov 2026" },
  projectUrl: "https://example.com/font",
  creator: { name: "Test & Foundry", url: "https://example.com" },
  summary: "A test font.",
  description: 'First <em>paragraph</em>.\n\nSecond <a href="/serif/">paragraph</a>.',
  features: [],
  fontFile: "/assets/fonts/test-font.woff2"
};

describe("Atom feed serialization", () => {
  it("places the image before separately wrapped paragraphs and preserves HTML safely", () => {
    const xml = buildAtomFeedXml([font]);
    const content = xml.match(/<content type="html">([\s\S]*?)<\/content>/)![1];
    expect(content.indexOf("&lt;img ")).toBeLessThan(content.indexOf("First"));
    expect(content).toContain("&lt;p&gt;First &lt;em&gt;paragraph&lt;/em&gt;.&lt;/p&gt;\n&lt;p&gt;Second");
    expect(content).toContain('href=&quot;https://www.beautifulwebtype.com/serif/&quot;');
    expect(content).toContain("Test Font by Test &amp;amp; Foundry");
    expect(xml).toContain('<summary type="html">&lt;p&gt;First');
  });

  it("preserves publication times and uses the latest actual update across timezones", () => {
    const timestamp = fc.record({
      milliseconds: fc.nat({ max: 86_399_999 }),
      offsetHours: fc.integer({ min: -12, max: 14 })
    }).map(({ milliseconds, offsetHours }) => {
      // Keep instants close enough for their local clock times to sort differently.
      const instant = Date.UTC(2026, 10, 4) + milliseconds;
      const local = new Date(instant + offsetHours * 3_600_000).toISOString().slice(0, -1);
      const sign = offsetHours < 0 ? "-" : "+";
      const offset = String(Math.abs(offsetHours)).padStart(2, "0");
      return { input: `${local}${sign}${offset}:00`, utc: new Date(instant).toISOString() };
    });
    const entry = fc.record({
      published: timestamp,
      updated: fc.option(timestamp, { nil: undefined })
    }).filter(({ published, updated }) => !updated || published.utc <= updated.utc);

    fc.assert(fc.property(fc.array(entry, { minLength: 1, maxLength: 12 }), (entries) => {
      const xml = buildAtomFeedXml(entries.map(({ published, updated }, i) => ({
        ...font, slug: `font-${i}`, dateAdded: published.input, updatedAt: updated?.input
      })));
      const published = entries.map((entry) => entry.published.utc);
      const updated = entries.map((entry) => (entry.updated ?? entry.published).utc);
      const latest = [...updated].sort().at(-1);
      expect(Array.from(xml.matchAll(/<published>(.*?)<\/published>/g), (match) => match[1])).toEqual(published);
      expect(Array.from(xml.matchAll(/<updated>(.*?)<\/updated>/g), (match) => match[1])).toEqual([latest, ...updated]);
    }));
  });
});
