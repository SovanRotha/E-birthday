import { Api, expect, password, test, uniqueEmail } from "./support";

test("an account can't open or change someone else's website, or the admin area", async ({
  website,
  browser,
}) => {
  const context = await browser.newContext();
  const stranger = new Api(context.request);
  await stranger.get("POST", "register", {
    name: "Stranger",
    email: uniqueEmail(),
    password,
    password_confirmation: password,
  });
  const page = await context.newPage();

  for (const path of [`/dashboard/websites/${website.id}`, `/preview/${website.id}`]) {
    await page.goto(path);
    await expect(page.getByRole("heading", { name: "There's nothing to unwrap here" })).toBeVisible();
  }
  // The admin area sends everyone else to their own websites.
  for (const path of ["/admin", "/admin/users"]) {
    await page.goto(path);
    await expect(page).toHaveURL("/dashboard");
    await expect(page.getByRole("heading", { name: "Hello, Stranger" })).toBeVisible();
  }
  for (const [method, path] of [
    ["PUT", `birthday-websites/${website.id}`],
    ["DELETE", `birthday-websites/${website.id}`],
    ["GET", "admin/users"],
  ]) {
    expect((await stranger.send(method, path, { birthday_person_name: "Hacked" })).status()).toBe(403);
  }
  await context.close();
});

test("other websites can't send requests in a signed-in person's name", async ({
  context,
  account,
  website,
}) => {
  await context.addCookies(JSON.parse(account).cookies);
  const answer = await context.request.delete(`http://localhost:8002/api/birthday-websites/${website.id}`, {
    headers: { Accept: "application/json", Origin: "https://evil.example" },
  });
  expect(answer.status()).toBe(401);
  const noToken = await context.request.delete(`http://localhost:8002/api/birthday-websites/${website.id}`, {
    headers: { Accept: "application/json", Origin: "http://localhost:3003" },
  });
  expect(noToken.status()).toBe(419);
});
