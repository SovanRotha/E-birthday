import { defineConfig, devices } from "@playwright/test";

/**
 * Tests the whole product in real browsers: `npm run test:e2e`. They start their own
 * API and website, on their own ports and with their own database (e_birthday_e2e),
 * so everyday data is never touched. PostgreSQL and Mailpit must be running.
 */
export const api = "http://localhost:8002";
export const site = "http://localhost:3003";
export const inbox = "http://localhost:8025";

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  workers: 4,
  retries: process.env.CI ? 1 : 0,
  forbidOnly: Boolean(process.env.CI),
  reporter: [["list"]],
  timeout: 45_000,
  expect: { timeout: 10_000 },
  use: { baseURL: site, trace: "retain-on-failure", screenshot: "only-on-failure", locale: "en-GB" },
  projects: [
    { name: "computer", use: { ...devices["Desktop Chrome"], viewport: { width: 1360, height: 850 } } },
    // The engine of Safari, which every browser on an iPhone uses.
    { name: "iphone", use: devices["iPhone 15"], testIgnore: ["admin.spec.ts", "access.spec.ts"] },
  ],
  webServer: [
    {
      cwd: "../BackEnd",
      command: [
        "php artisan migrate --force --seed",
        "php artisan db:seed --force --class=BrowserTestSeeder",
        "cd public",
        "php -d upload_max_filesize=50M -d post_max_size=56M -S 127.0.0.1:8002 ../vendor/laravel/framework/src/Illuminate/Foundation/resources/server.php",
      ].join(" && "),
      env: {
        DB_DATABASE: "e_birthday_e2e",
        APP_URL: api,
        FRONTEND_URL: site,
        SANCTUM_STATEFUL_DOMAINS: "localhost:3003",
        MEDIA_DRIVER: "local",
        PHP_CLI_SERVER_WORKERS: "4",
      },
      url: `${api}/api/platform`,
      timeout: 60_000,
    },
    {
      command: "npm run build && npx next start --port 3003",
      env: {
        NEXT_DIST_DIR: ".next-e2e",
        NEXT_PUBLIC_API_URL: api,
        NEXT_PUBLIC_SITE_URL: site,
        API_INTERNAL_URL: api,
      },
      url: site,
      timeout: 180_000,
    },
  ],
});
