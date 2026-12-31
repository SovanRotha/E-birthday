import { expect, openSurprise, photo, type Site, test } from "./support";

test("make a website, fill it, publish it, and take it offline", async ({ page, owner, browser }) => {
  await page.goto("/dashboard/websites/new");
  await page.getByLabel("Their name").fill("Bopha");
  await page.getByLabel("Birthday", { exact: true }).fill("2000-03-09");
  await page
    .getByRole("button", { name: "Add main photo" })
    .locator("xpath=following-sibling::input")
    .setInputFiles(photo);
  await page.getByRole("button", { name: "Create website" }).click();
  await expect(page).toHaveURL(/\/dashboard\/websites\/\d+$/);
  const id = Number(page.url().split("/").pop());
  const website = () =>
    owner.get<{ slug: string; greeting_title: string; photos: unknown[] }>("GET", `birthday-websites/${id}`);

  // The live preview follows, and the text survives a reload.
  const preview = page.frameLocator("iframe");
  await expect(preview.getByRole("heading", { level: 1 })).toBeVisible();
  await page.getByRole("navigation", { name: "Editor" }).getByRole("button", { name: "Sections" }).click();
  await page
    .getByRole("complementary", { name: "Tools" })
    .getByRole("button", { name: "Greeting", exact: true })
    .click();
  await page.getByRole("textbox", { name: "Greeting", exact: true }).fill("Happy Birthday, dear Bopha");
  await expect(preview.getByRole("heading", { level: 1 })).toHaveText("Happy Birthday, dear Bopha");
  await expect.poll(async () => (await website()).greeting_title).toBe("Happy Birthday, dear Bopha");
  await page.reload();
  await expect(preview.getByRole("heading", { level: 1 })).toHaveText("Happy Birthday, dear Bopha");

  await page.getByRole("navigation", { name: "Editor" }).getByRole("button", { name: "Media" }).click();
  await page
    .getByRole("button", { name: "Add photos" })
    .filter({ visible: true })
    .first()
    .locator("xpath=following-sibling::input")
    .setInputFiles(photo);
  await expect.poll(async () => (await website()).photos.length).toBe(1);

  await page.getByRole("button", { name: "Publish", exact: true }).click();
  await expect(page.getByRole("img", { name: "QR code that opens this website" })).toBeVisible();

  const { slug } = await website();
  const visitor = await browser.newPage();
  await openSurprise(visitor, slug);
  await expect(visitor.getByRole("heading", { name: "Moments with you" })).toBeVisible();
  await expect(visitor.getByRole("button", { name: "Open photo 1" })).toBeVisible();

  await page.getByRole("button", { name: "Unpublish" }).click();
  await expect(page.getByRole("button", { name: "Publish website" })).toBeVisible();
  expect((await visitor.goto(`/birthday/${slug}`))?.status()).toBe(404);
  await visitor.close();
  await owner.get("DELETE", `birthday-websites/${id}`);
});

test("websites for the same name made at the same moment each get their own address", async ({ owner }) => {
  const made = await Promise.all(
    Array.from({ length: 6 }, () =>
      owner.get<Site>("POST", "birthday-websites", {
        birthday_person_name: "Twin",
        birthday_date: "2001-04-02",
      }),
    ),
  );
  expect(new Set(made.map(({ slug }) => slug)).size).toBe(6);
  for (const { id } of made) await owner.get("DELETE", `birthday-websites/${id}`);
});

test("a file that only pretends to be a photo is refused", async ({ page, owner, website }) => {
  await page.goto(`/dashboard/websites/${website.id}`);
  await page.getByRole("navigation", { name: "Editor" }).getByRole("button", { name: "Media" }).click();
  await page
    .getByRole("button", { name: "Add photos" })
    .filter({ visible: true })
    .first()
    .locator("xpath=following-sibling::input")
    .setInputFiles({
      name: "holiday.jpg",
      mimeType: "image/jpeg",
      buffer: Buffer.from("<script>alert(1)</script>"),
    });
  await expect(page.getByText("holiday.jpg: Use a JPG, PNG or WebP image.")).toBeVisible();
  expect((await owner.get<{ photos: unknown[] }>("GET", `birthday-websites/${website.id}`)).photos).toEqual(
    [],
  );
});
