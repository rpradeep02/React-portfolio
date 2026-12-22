import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  // A test must never send a real email.
  await page.route("**/api.emailjs.com/**", (route) => route.abort());
  await page.goto("/");
});

test("the chat answers a ready-made question and links to the page", async ({ page }) => {
  await page.getByRole("button", { name: "Ask my AI" }).tap();
  const chat = page.getByRole("dialog", { name: "Ask about Pradeep" });
  await expect(chat.getByLabel("Your question")).toBeFocused();

  await chat.getByRole("button", { name: "Notice period?" }).tap();
  await expect(chat.getByText("Immediate to 15 days.")).toBeVisible();

  await chat.getByRole("link", { name: "Contact Pradeep" }).tap();
  await expect(chat).toBeHidden();
  await expect(page).toHaveURL(/#contact$/);
});

test("the chat says a typed question is not answered yet, and Escape closes it", async ({ page }) => {
  await page.getByRole("button", { name: "Ask about me", exact: true }).tap();
  const chat = page.getByRole("dialog", { name: "Ask about Pradeep" });
  await chat.getByLabel("Your question").fill("Do you like tea?");
  await chat.getByRole("button", { name: "Ask", exact: true }).tap();
  await expect(chat.getByText("This is a design preview")).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(chat).toBeHidden();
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
