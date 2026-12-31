import { inbox } from "../playwright.config";
import { expect, password, signIn, test, uniqueEmail } from "./support";

test("sign up, sign out, and get back in after forgetting the password", async ({ page, request }) => {
  const email = uniqueEmail();
  await page.goto("/register");
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page.getByLabel("Your name")).toHaveAttribute("aria-invalid", "true");

  await page.getByLabel("Your name").fill("Sophea");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password", { exact: true }).fill(password);
  await page.getByLabel("Repeat password").fill(password);
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page).toHaveURL(/\/dashboard$/);

  await page.getByRole("button", { name: "Sign out" }).click();
  await expect(page).toHaveURL(/\/$/);
  await page.goto("/dashboard");
  await expect(page).toHaveURL(/\/login/);

  await page.goto("/forgot-password");
  await page.getByLabel("Email").fill(email);
  await page.getByRole("button", { name: "Email me a reset link" }).click();
  await expect(page.getByText("It works for 60 minutes")).toBeVisible();

  let link = "";
  await expect(async () => {
    const found = await (
      await request.get(`${inbox}/api/v1/search?query=${encodeURIComponent(`to:${email}`)}`)
    ).json();
    const mail = await (await request.get(`${inbox}/api/v1/message/${found.messages[0].ID}`)).json();
    link = mail.Text.match(/http:\/\/localhost:3003\/reset-password\S+/)[0].replace(/[)\]]+$/, "");
  }).toPass({ timeout: 15_000 });

  await page.goto(link);
  await page.getByLabel("New password", { exact: true }).fill("newcandles1");
  await page.getByLabel("Repeat new password").fill("newcandles1");
  await page.getByRole("button", { name: "Save new password" }).click();
  await page.getByRole("link", { name: "Sign in" }).click();

  await signIn(page, email);
  await expect(
    page.getByText("do not match", { exact: false }).or(page.getByRole("alert")).first(),
  ).toBeVisible();
  await signIn(page, email, "newcandles1");
  await expect(page).toHaveURL(/\/dashboard$/);
});
