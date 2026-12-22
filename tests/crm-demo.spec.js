import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "@playwright/test";

// The CRM page on the built site: honest about having no recordings, and no backend.
test("the built CRM page says it has no recordings and calls no backend", async ({ page, baseURL }) => {
  const elsewhere = [];
  page.on("request", (request) => {
    if (!request.url().startsWith(baseURL) && !request.url().startsWith("data:")) {
      elsewhere.push(request.url());
    }
  });

  await page.goto("/crm-demo");
  await expect(page.getByText("No recordings yet.")).toBeVisible();
  await expect(page.getByText("Log in as")).toBeHidden();
  await page.waitForLoadState("networkidle");
  expect(elsewhere).toEqual([]);
});

test("the built site does not contain the backend's address", () => {
  // Built by the web server in playwright.config.js.
  const files = readdirSync("dist-e2e", { recursive: true }).filter((name) => /\.(js|html|css|json)$/.test(name));
  expect(files.length).toBeGreaterThan(5);

  const leaks = files.filter((name) =>
    /localhost:\d|127\.0\.0\.1|demo_users/.test(readFileSync(join("dist-e2e", name), "utf8"))
  );
  expect(leaks).toEqual([]);
});
