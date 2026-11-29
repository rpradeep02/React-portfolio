import { defineConfig, devices } from "@playwright/test";

const URL = "http://127.0.0.1:4173";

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
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",
  use: { baseURL: URL, trace: "retain-on-failure" },
  projects: [
    { name: "iphone-portrait", use: iPhone(440, 956) },
    { name: "iphone-landscape", use: iPhone(956, 440) },
  ],
  // Builds with drafts visible, into its own folder, so the case study and
  // post pages are tested before they are published.
  webServer: {
    command:
      "npx vite build --outDir dist-e2e && npx vite preview --outDir dist-e2e --host 127.0.0.1 --port 4173 --strictPort",
    env: { VITE_SHOW_DRAFTS: "true" },
    url: URL,
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
