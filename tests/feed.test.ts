import fc from "fast-check";
import { describe, expect, it } from "vitest";

import { GET } from "@/app/feed.xml/route";
import { typefaceData } from "@/content/typefaces";
import { loadTypefaces } from "@/lib/content";
import { buildAtomFeedXml } from "@/lib/feed";

const [font] = loadTypefaces();

describe("Atom feed serialization", () => {
  it("identifies the author by name and site without publishing an email address", () => {
    const xml = buildAtomFeedXml([font]);
    expect(xml).toContain("<name>Chad Mazzola</name>");
    expect(xml).toContain("<uri>https://www.beautifulwebtype.com/</uri>");
    expect(xml).not.toContain("<email>");
  });

  it("serves one Atom entry per catalog page, newest publication first", async () => {
    const response = GET();
    expect(response.headers.get("content-type")).toContain("application/atom+xml");
    const entries = Array.from((await response.text()).matchAll(/<entry>([\s\S]*?)<\/entry>/g), ([, entry]) => entry);
    const actual = entries.map((entry) => ({
      id: entry.match(/<id>(.*?)<\/id>/)![1],
      published: entry.match(/<published>(.*?)<\/published>/)![1]
    }));
    const expected = typefaceData.map(({ slug, dateAdded }) => ({
      id: `https://www.beautifulwebtype.com/${slug}/`,
      published: new Date(dateAdded).toISOString()
    }));
    expect(actual).toHaveLength(expected.length);
    expect(actual).toEqual(expect.arrayContaining(expected));
    expect(actual.map(({ published }) => published)).toEqual(expected.map(({ published }) => published).sort().reverse());
  });

  it("preserves paragraph boundaries, markup and root-relative links in HTML content", () => {
    const slug = fc.stringMatching(/^[a-z][a-z0-9-]{0,15}$/);
    fc.assert(fc.property(
      fc.array(slug, { minLength: 2, maxLength: 6 }),
      fc.constantFrom("\n\n", "\r\n\r\n", "\n \n"),
      (links, separator) => {
        const description = links.map((link) => `<em>Visit</em> <a href="/${link}/">here</a>.`).join(separator);
        const xml = buildAtomFeedXml([{ ...font, name: "A & B", creator: { ...font.creator, name: "C & D" }, description }]);
        const paragraphs = links.map((link) =>
          `&lt;p&gt;&lt;em&gt;Visit&lt;/em&gt; &lt;a href=&quot;https://www.beautifulwebtype.com/${link}/&quot;&gt;here&lt;/a&gt;.&lt;/p&gt;`
        ).join("\n");
        expect(xml).toContain(`<summary type="html">${paragraphs}</summary>`);
        const content = xml.match(/<content type="html">([\s\S]*?)<\/content>/)![1];
        const [image, ...body] = content.split("\n");
        expect(image).toContain("&lt;img ");
        expect(image).toContain("A &amp;amp; B by C &amp;amp; D");
        expect(body.join("\n")).toBe(paragraphs);
      }
    ));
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
