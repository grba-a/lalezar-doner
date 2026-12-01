import { defineConfig, devices } from "@playwright/test";

const phone = (width: number) => ({ ...devices["iPhone 15"], viewport: { width, height: 844 } });

// BASE_URL=https://lalezar-doner.vercel.app runs the same tests against the deployment
const base = process.env.BASE_URL ?? "http://localhost:4800";

export default defineConfig({
  testDir: "tests",
  timeout: 45_000,
  fullyParallel: true,
  reporter: "line",
  use: { baseURL: base },
  webServer: process.env.BASE_URL ? undefined : { command: "npm run dev", url: base, reuseExistingServer: true, timeout: 120_000 },
  projects: [
    { name: "webkit", use: { ...devices["Desktop Safari"], viewport: { width: 1440, height: 900 } } },
    { name: "webkit-360", use: phone(360) },
    { name: "webkit-390", use: phone(390) },
    { name: "webkit-430", use: phone(430) },
  ],
});
