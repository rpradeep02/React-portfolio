import { expect, test } from "@playwright/test";

const open = async (page) => {
  await page.getByRole("button", { name: "Ask my AI" }).click();
  return page.getByRole("dialog", { name: "Ask about Pradeep" });
};
const ask = async (chat, question) => {
  await chat.getByLabel("Your question").fill(question);
  await chat.getByRole("button", { name: "Ask", exact: true }).click();
};
// The AI itself is faked in these tests, except in the last one.
const fakeAnswer = (page, body, status = 200) =>
  page.route("**/api/ask", (route) => route.fulfill({ status, json: body }));

test.beforeEach(async ({ page }, { project }) => {
  // GitHub's machines have no graphics card, and draw the big 3D computer at a
  // few frames a second. These tests are about the chat, so they do without it.
  // clicks.chrome.spec.js checks "Ask my AI" with the 3D computer on.
  if (project.name === "chrome-laptop") {
    await page.addInitScript(() => window.localStorage.setItem("lite-mode", "on"));
  }
  await page.goto("/");
});

test("a ready question is answered without using the AI, and links to the page", async ({ page }) => {
  let calls = 0;
  await page.route("**/api/ask", (route) => { calls += 1; return route.abort(); });
  const chat = await open(page);
  await expect(chat.getByLabel("Your question")).toBeFocused();

  await chat.getByRole("button", { name: "Notice period?" }).click();
  await expect(chat.getByText("Immediate to 15 days.")).toBeVisible();

  await chat.getByRole("link", { name: "Contact Pradeep" }).click();
  await expect(chat).toBeHidden();
  await expect(page).toHaveURL(/#contact$/);
  expect(calls).toBe(0);
});

test("the floating button never covers the first screen's links, and opens the chat further down", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  const floating = page.getByRole("button", { name: "Ask about me", exact: true });
  await expect(page.getByRole("link", { name: "Email", exact: true })).toBeVisible();
  await expect(floating).toBeHidden();

  await page.locator("#about").evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
  await floating.click();
  await expect(page.getByRole("dialog", { name: "Ask about Pradeep" })).toBeVisible();
});

test("a question card on the page opens the chat with its answer", async ({ page }) => {
  await page.locator("#ask").evaluate((el) => el.scrollIntoView({ block: "start", behavior: "instant" }));
  await page.getByRole("button", { name: "Where would Pradeep like to work?" }).click();
  await expect(page.getByRole("dialog").getByText("Chennai is the first choice.")).toBeVisible();
});

test("a typed question shows the AI's answer, and the next one carries the last question", async ({ page }) => {
  const sent = [];
  await page.route("**/api/ask", (route) => {
    sent.push(route.request().postDataJSON());
    return route.fulfill({ json: { status: "answered", answer: `Answer ${sent.length} <b>plain</b>`, link: "experience" } });
  });
  const chat = await open(page);
  await ask(chat, "Has Pradeep used Kafka?");
  // Shown as plain text: an answer can never add HTML to the page.
  await expect(chat.getByText("Answer 1 <b>plain</b>")).toBeVisible();
  await expect(chat.getByRole("link", { name: "See the jobs" })).toHaveAttribute("href", "/#experience");

  await ask(chat, "Where?");
  await expect(chat.getByText("Answer 2 <b>plain</b>")).toBeVisible();
  expect(sent).toEqual([
    { question: "Has Pradeep used Kafka?" },
    { question: "Where?", previous: "Has Pradeep used Kafka?" },
  ]);
});

test("a limit or a lost connection is explained, and the chat keeps working", async ({ page }) => {
  await fakeAnswer(page, { status: "too_many", answer: "I need a short break.", link: "none" }, 429);
  const chat = await open(page);
  await ask(chat, "One");
  await expect(chat.getByText("I need a short break.")).toBeVisible();

  await page.unroute("**/api/ask");
  await page.route("**/api/ask", (route) => route.abort());
  await ask(chat, "Two");
  await expect(chat.getByText("I couldn't reach the AI.")).toBeVisible();

  await chat.getByRole("button", { name: "Notice period?" }).click();
  await expect(chat.getByText("Immediate to 15 days.")).toBeVisible();
});

test("Escape closes the chat while the AI is still thinking", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.route("**/api/ask", () => {}); // Never answers.
  const chat = await open(page);
  await ask(chat, "Slow one");
  await expect(chat.getByText("Thinking…")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(chat).toBeHidden();

  await open(page);
  await expect(chat.getByText("Thinking…")).toBeHidden();
  await expect(chat.getByText("Slow one")).toBeHidden();
  expect(errors).toEqual([]);
});

test("without a key, the real server function says the AI is not available", async ({ page, request }) => {
  const chat = await open(page);
  await ask(chat, "What does Pradeep do?");
  await expect(chat.getByText("The AI isn't available right now.")).toBeVisible();

  expect((await request.get("/api/ask")).status()).toBe(405);
  const elsewhere = await request.post("/api/ask", { data: { question: "Hi" }, headers: { origin: "https://other.test" } });
  expect(elsewhere.status()).toBe(400);
});
