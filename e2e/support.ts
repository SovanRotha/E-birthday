import { type Page, type APIRequestContext, test as base, expect } from "@playwright/test";
import { api, site } from "../playwright.config";

export { expect };
export const password = "candles123";
export const photo = "e2e/files/photo.jpg";

/** Talks to the API the way the website does: with a session cookie and a CSRF token. */
export class Api {
  constructor(private readonly request: APIRequestContext) {}

  async send(method: string, path: string, data?: unknown) {
    const headers = { Accept: "application/json", Origin: site };
    if (method !== "GET") await this.request.get(`${api}/sanctum/csrf-cookie`, { headers });
    const { cookies } = await this.request.storageState();
    const token = cookies.find(({ name }) => name === "XSRF-TOKEN")?.value ?? "";
    return this.request.fetch(`${api}/api/${path}`, {
      method,
      data,
      headers: { ...headers, "X-XSRF-TOKEN": decodeURIComponent(token) },
    });
  }

  async get<T>(method: string, path: string, data?: unknown): Promise<T> {
    const response = await this.send(method, path, data);
    expect(response.ok(), `${method} ${path}: ${response.status()} ${await response.text()}`).toBe(true);
    return response.status() === 204 ? (undefined as T) : (await response.json()).data;
  }
}

export interface Site {
  id: number;
  slug: string;
}

export const uniqueEmail = () => `e2e-${Date.now()}-${Math.random().toString(36).slice(2, 8)}@example.com`;

interface Fixtures {
  /** The API as the owner who is signed in on `page`. */
  owner: Api;
  /** A published website of that owner. */
  website: Site;
  problems: string[];
}

/** One account per worker, because signing up is limited per minute. */
export const test = base.extend<Fixtures, { account: string }>({
  account: [
    async ({ playwright }, use) => {
      const request = await playwright.request.newContext();
      const email = uniqueEmail();
      await new Api(request).get("POST", "register", {
        name: "Dara",
        email,
        password,
        password_confirmation: password,
      });
      const state = await request.storageState();
      await request.dispose();
      await use(JSON.stringify(state));
    },
    { scope: "worker" },
  ],
  owner: async ({ context, account }, use) => {
    await context.addCookies(JSON.parse(account).cookies);
    await use(new Api(context.request));
  },
  website: async ({ owner }, use) => {
    const { id } = await owner.get<Site>("POST", "birthday-websites", {
      birthday_person_name: "Maly",
      birthday_date: "1999-06-14",
    });
    const website = await owner.get<Site>("POST", `birthday-websites/${id}/publish`);
    await use(website);
    // Also deletes its files. A test may have done it already.
    await owner.send("DELETE", `birthday-websites/${id}`);
  },
  /** Scripts that crash fail the test, even when everything on the screen looks right. */
  problems: [
    async ({ page }, use) => {
      const problems: string[] = [];
      page.on("pageerror", (error) => problems.push(error.message));
      await use(problems);
      expect(problems).toEqual([]);
    },
    { auto: true },
  ],
});

export async function openSurprise(page: Page, slug: string) {
  await page.goto(`/birthday/${slug}`);
  await page.getByRole("button", { name: "Open Your Surprise" }).click();
  await expect(page.getByRole("heading", { level: 1, name: /Happy Birthday/ })).toBeVisible();
}

export async function signIn(page: Page, email: string, secret = password) {
  await page.goto("/login");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password", { exact: true }).fill(secret);
  await page.getByRole("button", { name: "Sign in" }).click();
}
