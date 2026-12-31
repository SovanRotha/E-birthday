import { expect, signIn, test } from "./support";

test("staff take a website offline, and its owner can't publish it again", async ({
  browser,
  owner,
  website,
}) => {
  const page = await browser.newPage();
  await signIn(page, "admin@e2e.example.com");
  await expect(page).toHaveURL(/\/dashboard$/);
  for (const area of ["", "/websites", "/users", "/media", "/music", "/themes", "/wishes", "/settings"]) {
    await page.goto(`/admin${area}`);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  }

  // The list shows the newest first; other tests add websites with the same name.
  await page.goto("/admin/websites");
  const row = page
    .locator("li, tr")
    .filter({ has: page.locator(`a[href="/dashboard/websites/${website.id}"]`) });
  await row.getByLabel("Status of the website for Maly").selectOption("archived");
  await expect(async () => {
    expect((await page.request.get(`/birthday/${website.slug}`)).status()).toBe(404);
  }).toPass();
  expect((await owner.send("POST", `birthday-websites/${website.id}/publish`)).status()).toBe(403);
  await page.close();
});
