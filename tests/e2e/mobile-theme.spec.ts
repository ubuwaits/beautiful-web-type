import { expect, test } from "@playwright/test";

test.use({ browserName: "webkit", viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

test.describe("mobile Safari themes", () => {
  for (const system of ["light", "dark"] as const) {
    for (const saved of [null, "light", "dark"] as const) {
      test(`uses ${saved ?? "system preference"} with a ${system} system before hydration`, async ({ page }) => {
        await page.emulateMedia({ colorScheme: system });
        await page.addInitScript((value) => {
          if (value) localStorage.setItem("bwt-theme", value);
        }, saved);
        await page.route(/\/_next\/.*\.js(?:\?.*)?$/, (route) => route.abort());
        await page.goto("/", { waitUntil: "domcontentloaded" });
        const expected = saved ?? system;
        const html = page.locator("html");
        if (expected === "dark") await expect(html).toContainClass("dark");
        else await expect(html).not.toContainClass("dark");
        await expect(html).toHaveCSS("color-scheme", expected);
      });
    }
  }

  test("follows system changes until a manual choice is made", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto("/");
    await expect(page.getByRole("tab", { name: "Dark theme" })).toHaveAttribute("aria-selected", "true");
    await page.emulateMedia({ colorScheme: "light" });
    await expect(page.locator("html")).not.toContainClass("dark");
    await expect(page.getByRole("tab", { name: "Light theme" })).toHaveAttribute("aria-selected", "true");
    await page.emulateMedia({ colorScheme: "dark" });
    await expect(page.locator("html")).toContainClass("dark");
    expect(await page.evaluate(() => localStorage.getItem("bwt-theme"))).toBeNull();
    await page.getByRole("tab", { name: "Light theme" }).tap();
    await page.emulateMedia({ colorScheme: "light" });
    await page.emulateMedia({ colorScheme: "dark" });
    await expect(page.locator("html")).not.toContainClass("dark");
  });

  test("keeps a manual dark choice across full page loads and reloads", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto("/");
    await page.getByRole("tab", { name: "Dark theme" }).tap();
    await expect.poll(() => page.evaluate(() => localStorage.getItem("bwt-theme"))).toBe("dark");

    for (const path of ["/newsreader/", "/serif/", "/"]) {
      await page.goto(path);
      await expect(page.locator("html")).toContainClass("dark");
      await expect(page.getByRole("tab", { name: "Dark theme" })).toHaveAttribute("aria-selected", "true");
    }
    await page.reload();
    await expect(page.locator("html")).toContainClass("dark");
  });
});
