import { expect, openSurprise, test } from "./support";

test("play with every surprise on the page", async ({ page, owner, website }) => {
  const at = `birthday-websites/${website.id}`;
  await owner.get("POST", `${at}/gifts`, {
    title: "Open me",
    gift_type: "text",
    description: "A trip to the sea",
  });
  await owner.get("POST", `${at}/memories`, { title: "First day", event_date: "2015-09-01" });
  await owner.get("PUT", `${at}/sections/letter`, {
    content: {
      style: "classic",
      greeting: null,
      body: "You make every day **brighter**.",
      signature: "Dara",
    },
  });
  await openSurprise(page, website.slug);

  await page.getByRole("button", { name: "Light all the candles" }).click();
  const blow = page.getByRole("button", { name: /hold/i });
  await blow.scrollIntoViewIfNeeded();
  await blow.dispatchEvent("pointerdown", { pointerId: 1, button: 0, isPrimary: true });
  await expect(page.getByText("Your wish is on its way.")).toBeVisible();

  await page.locator("[data-item=letter] button").first().click();
  await expect(page.getByText("You make every day")).toBeVisible();

  await page.locator("[data-item=gifts] button").first().click();
  await expect(page.getByText("A trip to the sea")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("dialog")).toHaveCount(0);

  await expect(page.getByRole("heading", { name: "First day" })).toBeVisible();
  for (const balloon of [1, 2, 3, 4]) {
    await page.getByRole("button", { name: `Pop balloon ${balloon} of 4` }).click();
  }
  await expect(page.getByRole("button", { name: "Blow them up again" })).toBeVisible();
});

test("a wish appears once the owner approves it", async ({ page, owner, website }) => {
  await openSurprise(page, website.slug);
  const message = `Stay as lovely as you are! ${Date.now()}`;
  await page.getByLabel("Your name").fill("Nary");
  await page.getByLabel("Your wish").fill(message);
  await page.getByRole("button", { name: "Send your wish" }).click();
  await expect(page.getByText("Thank you, Nary")).toBeVisible();

  const at = `birthday-websites/${website.id}`;
  const [wish] = await owner.get<{ id: number; message: string }[]>("GET", `${at}/wishes`);
  expect(wish.message).toBe(message);
  await openSurprise(page, website.slug);
  await expect(page.getByText(message)).toHaveCount(0);

  await owner.get("PATCH", `wishes/${wish.id}`, { status: "approved" });
  await openSurprise(page, website.slug);
  await expect(page.getByText(message)).toBeVisible();
});

test("shared links have a preview, and private details stay private", async ({ request, website, page }) => {
  const html = await (await request.get(`/birthday/${website.slug}`)).text();
  expect(html).toContain('property="og:title"');
  expect(html).toContain("noindex");
  for (const secret of ["1999-", "user_id", "@example.com", "Dara"]) expect(html).not.toContain(secret);

  const card = await request.get(`/birthday/${website.slug}/card`);
  expect(card.headers()["content-type"]).toBe("image/png");
  expect((await request.get("/birthday/nobody-here")).status()).toBe(404);
  await page.goto("/birthday/nobody-here");
  await expect(page.getByRole("heading", { name: "There's nothing to unwrap here" })).toBeVisible();
});
