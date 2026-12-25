import { defineConfig, devices } from "@playwright/test";

const URL = "http://127.0.0.1:4173";

// Uses the Google Chrome on this computer. GitHub's runners have it too.
const CHROME = /\.chrome\.spec\.js$/;
const CHAT = /chat\.spec\.js$/;

// Safari's engine (WebKit) at the iPhone 17 Pro Max browser size, both ways up.
const iPhone = (width, height) => ({
  ...devices["iPhone 15 Pro Max"],
  viewport: { width, height },
  screen: { width, height },
});

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  // "github" shows the name and the reason of a failed test on the pull request.
  reporter: process.env.CI ? [["list"], ["github"], ["html", { open: "never" }]] : "list",
  use: { baseURL: URL, trace: "retain-on-failure" },
  projects: [
    { name: "iphone-portrait", testIgnore: CHROME, use: iPhone(440, 956) },
    { name: "iphone-landscape", testIgnore: CHROME, use: iPhone(956, 440) },
    { name: "chrome-laptop", testMatch: [CHROME, CHAT], use: { channel: "chrome", viewport: { width: 1440, height: 900 } } },
    { name: "chrome-large", testMatch: CHROME, use: { channel: "chrome", viewport: { width: 2560, height: 1440 } } },
    { name: "chrome-android", testMatch: [CHROME, CHAT], use: { ...devices["Pixel 7"], channel: "chrome" } },
  ],
  // Builds with drafts visible, into its own folder, so the case study and
  // post pages are tested before they are published.
  webServer: {
    command:
      "npx vite build --outDir dist-e2e && npx vite preview --outDir dist-e2e --host 127.0.0.1 --port 4173 --strictPort",
    // No key: a test must never use up the real AI's daily questions.
    env: { VITE_SHOW_DRAFTS: "true", GROQ_API_KEY: "" },
    url: URL,
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
