import fc from "fast-check";
import { describe, expect, it } from "vitest";
import { compareReleaseVersions } from "../scripts/release-version";

describe("upstream release comparison", () => {
  const component = fc.nat({ max: 9999 });
  const components = fc.array(component, { maxLength: 4 });

  it("orders unpadded versions by the first differing component", () => {
    fc.assert(fc.property(
      components,
      component,
      fc.integer({ min: 1, max: 100 }),
      components,
      components,
      (prefix, value, increase, leftTail, rightTail) => {
        const earlier = [...prefix, value, ...leftTail].join(".");
        const later = [...prefix, value + increase, ...rightTail].join(".");
        expect(compareReleaseVersions(earlier, later)).toBe("newer");
        expect(compareReleaseVersions(later, earlier)).toBe("older");
      }
    ), { examples: [[[2], 9, 1, [], []]] });
  });

  it("recognizes a release despite tag decorations and trailing zero components", () => {
    fc.assert(fc.property(
      fc.array(component, { minLength: 1, maxLength: 5 }),
      fc.constantFrom("", "v", "v.", "release_", "release_v"),
      fc.nat({ max: 3 }),
      fc.constantFrom("", "R", "-vf", "-Italic"),
      (parts, prefix, zeros, suffix) => {
        const version = parts.join(".");
        const tag = prefix + version + ".0".repeat(zeros) + suffix;
        expect(compareReleaseVersions(version, tag)).toBe("current");
      }
    ));
  });

  it("matches either version of a compound tag and leaves disjoint versions unordered", () => {
    const versions = fc.uniqueArray(component, { minLength: 3, maxLength: 3 });
    fc.assert(fc.property(versions, ([roman, italic, other]) => {
      const tag = `v2.${roman}R/2.${italic}-Italic`;
      expect(compareReleaseVersions(`2.${roman}`, tag)).toBe("current");
      expect(compareReleaseVersions(`2.${italic}`, tag)).toBe("current");
      expect(compareReleaseVersions(`2.${other}`, tag)).toBe("indeterminate");
    }));
  });

  it.each([
    ["3.052R", "3.052R/1.072-Italic", "current"],
    ["v4.005R", "4.005-vf", "current"],
    ["v1.012", "v1.010", "older"],
    ["release_1.3", "release_1.2", "older"],
    ["1.010", "1.1", "indeterminate"],
    ["1.0", "1.1-beta", "indeterminate"],
    ["", "1.0", "indeterminate"],
    ["winter", "spring", "indeterminate"]
  ])("%s against %s is %s", (recorded, upstream, expected) => {
    expect(compareReleaseVersions(recorded, upstream)).toBe(expected);
  });
});
