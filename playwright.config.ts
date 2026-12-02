import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:3185";

export default defineConfig({
  testDir: "./tests/browser",
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  use: { baseURL, reducedMotion: "reduce", trace: "retain-on-failure" },
  webServer: {
    command: "pnpm --filter kineto-site start --hostname 127.0.0.1 --port 3185",
    url: baseURL,
  },
});
