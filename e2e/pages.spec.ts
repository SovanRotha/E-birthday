import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";
import { expect, openSurprise, test } from "./support";

const widths = [320, 375, 768, 1024, 1440];
const open = ["/", "/login", "/register", "/forgot-password"];
const own = ["/dashboard", "/dashboard/websites/new", "/dashboard/profile", "/dashboard/themes"];

async function expectGoodPage(page: Page, name: string) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  expect
    .soft(
      violations.map(
        ({ id, nodes }) =>
          `${id}: ${nodes
            .map(({ target }) => target.join(" "))
            .slice(0, 3)
            .join(" | ")}`,
      ),
      name,
    )
    .toEqual([]);

  for (const width of widths) {
    await page.setViewportSize({ width, height: 800 });
    const tooWide = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect.soft(tooWide, `${name} is too wide at ${width}px`).toBeLessThanOrEqual(0);
  }
}

for (const path of open) {
  test(`${path} is accessible and fits every screen`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await page.waitForLoadState("networkidle");
    await expectGoodPage(page, path);
  });
}

for (const path of own) {
  test(`${path} is accessible and fits every screen`, async ({ page, website }) => {
    expect(website.id).toBeGreaterThan(0);
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await page.waitForLoadState("networkidle");
    await expectGoodPage(page, path);
  });
}

test("the editor is accessible and fits every screen", async ({ page, website }) => {
  await page.goto(`/dashboard/websites/${website.id}`);
  await expect(page.frameLocator("iframe").getByRole("heading", { level: 1 })).toBeVisible();
  await expectGoodPage(page, "editor");
});

test("a birthday page is accessible and fits every screen", async ({ page, website }) => {
  // Without movement, so nothing is measured halfway through fading in.
  await page.emulateMedia({ reducedMotion: "reduce" });
  await openSurprise(page, website.slug);
  await expect(page.getByLabel("Your wish")).toBeVisible();
  for (const section of await page.locator("[data-item]").all()) {
    await section.scrollIntoViewIfNeeded();
    await page.waitForTimeout(250);
  }
  await page.waitForTimeout(1000);
  await expectGoodPage(page, "birthday page");
});
