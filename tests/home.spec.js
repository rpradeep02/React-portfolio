import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  // A test must never send a real email.
  await page.route("**/api.emailjs.com/**", (route) => route.abort());
  await page.goto("/");
});

test("a job card opens its details and closes them again", async ({ page }) => {
  const job = page.locator("article").filter({ hasText: "Cornerstone OnDemand" });
  const details = job.getByText("Enhanced group-based access control");
  await expect(details).toBeHidden();

  await job.getByRole("button", { name: /^Show details/ }).tap();
  await expect(details).toBeVisible();

  await job.getByRole("button", { name: /^Show less/ }).tap();
  await expect(details).toBeHidden();
});

test("Skills comes first after the opening screen", async ({ page }) => {
  await expect(page.locator("main h2").first()).toHaveText("Skills.");
  await page.getByRole("link", { name: "See my skills" }).tap();
  await expect
    .poll(() => page.locator("#skills").evaluate((el) => Math.abs(el.getBoundingClientRect().top)))
    .toBeLessThanOrEqual(5);
});

test("the AI skills lead the Skills section, with a link to the certificate", async ({ page }) => {
  // The section fades in when a visitor reaches it.
  await page.getByRole("link", { name: "See my skills" }).tap();
  const skills = page.locator("section").filter({ has: page.locator("#skills") });
  await expect(skills.locator("h3").first()).toHaveText("AI engineering");
  await expect(skills.getByText("LLM evals", { exact: true })).toBeVisible();
  await expect(skills.getByRole("link", { name: /Claude Certified Architect/ })).toHaveAttribute(
    "href",
    /^https:\/\/www\.credly\.com\/badges\//,
  );
});
