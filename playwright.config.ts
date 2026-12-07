import { defineConfig, devices } from "@playwright/test";
import { buildDir } from "./scripts/lib/assets";

// The tests run against an existing build; nothing here builds the site. Run `bun run build` first,
// or point DIST_DIR at another build folder.
// E2E_PORT lets two builds be tested side by side.
const port = Number(process.env.E2E_PORT ?? 4400);
const distDir = buildDir();
const ci = Boolean(process.env.CI);

export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  forbidOnly: ci,
  retries: ci ? 1 : 0,
  reporter: ci
    ? [["github"], ["list"], ["html", { open: "never" }]]
    : [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: `http://localhost:${port}`,
    trace: "retain-on-failure",
  },
  webServer: {
    command: "bun scripts/serve.ts",
    env: { DIST_DIR: distDir, PORT: String(port) },
    url: `http://localhost:${port}/`,
    reuseExistingServer: !ci,
  },
  projects: [
    {
      // Every spec not written for another device.
      name: "desktop",
      testIgnore: ["touch.spec.ts", "phone.spec.ts"],
      use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 900 } },
    },
    {
      // A touch screen wide enough for the desktop menu bar.
      name: "touch",
      testMatch: "touch.spec.ts",
      use: { ...devices["iPad Pro 11 landscape"], browserName: "chromium" },
    },
    {
      name: "phone",
      testMatch: "phone.spec.ts",
      use: { ...devices["Pixel 7"], viewport: { width: 375, height: 812 } },
    },
  ],
});
