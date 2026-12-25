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

test("a ready question is answered without using the AI, and links to the page", async ({ page, isMobile }) => {
  let calls = 0;
  await page.route("**/api/ask", (route) => { calls += 1; return route.abort(); });
  const chat = await open(page);
  // On a phone, focusing the text box would open the keyboard over the chat.
  await expect(isMobile ? chat : chat.getByLabel("Your question")).toBeFocused();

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

test("a typed question shows the AI's answer, and the next one carries the conversation", async ({ page }) => {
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
    { question: "Has Pradeep used Kafka?", history: [] },
    {
      question: "Where?",
      history: [
        { from: "visitor", text: "Has Pradeep used Kafka?" },
        { from: "assistant", text: "Answer 1 <b>plain</b>" },
      ],
    },
  ]);
});

test("profile links and the weather credit open in a new tab, and the chat stays", async ({ page }) => {
  const chat = await open(page);
  for (const [link, name, href] of [
    ["github", "Open Pradeep's GitHub", "https://github.com/rpradeep02"],
    ["linkedin", "Open Pradeep's LinkedIn", /^https:\/\/www\.linkedin\.com\/in\//],
    ["weather", "Weather data by Open-Meteo.com", "https://open-meteo.com/"],
  ]) {
    await page.unroute("**/api/ask");
    await fakeAnswer(page, { status: "general", answer: `Here is the ${link}.`, link });
    await ask(chat, link);
    const button = chat.getByRole("link", { name });
    await expect(button).toHaveAttribute("href", href);
    await expect(button).toHaveAttribute("target", "_blank");
  }
});

// Answers with each status in turn, and notes the count the chat sent along.
const countsFor = async (page, statuses) => {
  const counts = [];
  await page.route("**/api/ask", (route) => {
    const { smallTalk = 0 } = route.request().postDataJSON();
    counts.push(smallTalk);
    return route.fulfill({ json: { status: statuses[counts.length - 1], answer: `Reply ${counts.length}`, link: "none" } });
  });
  return counts;
};

test("the chat counts off-topic questions in a row", async ({ page }) => {
  const counts = await countsFor(page, ["general", "chat", "busy", "off_topic", "general"]);
  const chat = await open(page);
  for (const i of [1, 2, 3, 4, 5]) {
    await ask(chat, `Question ${i}`);
    await expect(chat.getByText(`Reply ${i}`)).toBeVisible();
  }
  expect(counts).toEqual([0, 1, 2, 2, 3]);
});

test("the count starts again after an answer about Pradeep, or a ready question", async ({ page }) => {
  const counts = await countsFor(page, ["general", "answered", "general", "general"]);
  const chat = await open(page);
  for (const i of [1, 2, 3, 4]) {
    if (i === 4) await chat.getByRole("button", { name: "Notice period?" }).click();
    await ask(chat, `Question ${i}`);
    await expect(chat.getByText(`Reply ${i}`)).toBeVisible();
  }
  expect(counts).toEqual([0, 1, 0, 0]);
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
  await expect(chat.getByRole("link", { name: "Contact Pradeep" })).toHaveAttribute("href", "/#contact");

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
  await expect(chat.getByText("Still thinking.")).toBeVisible({ timeout: 8000 });
  await page.keyboard.press("Escape");
  await expect(chat).toBeHidden();

  await open(page);
  await expect(chat.getByText(/thinking/i)).toBeHidden();
  await expect(chat.getByText("Slow one")).toBeHidden();
  expect(errors).toEqual([]);
});

test("without a key, the real server function says the AI is not available", async ({ page, request }) => {
  const chat = await open(page);
  await ask(chat, "What does Pradeep do?");
  await expect(chat.getByText("The AI isn't available right now.")).toBeVisible();
  await expect(chat.getByRole("link", { name: "Contact Pradeep" })).toBeVisible();

  expect((await request.get("/api/ask")).status()).toBe(405);
  const elsewhere = await request.post("/api/ask", { data: { question: "Hi" }, headers: { origin: "https://other.test" } });
  expect(elsewhere.status()).toBe(400);
});

test("on a phone the chat fills the width, and stays above the keyboard", async ({ page, isMobile }) => {
  test.skip(!isMobile, "phones only");
  const chat = await open(page);
  const boxOf = async () => {
    await page.waitForTimeout(700); // The opening animation.
    return chat.boundingBox();
  };
  for (const width of [320, 393, 465, 600]) {
    await page.setViewportSize({ width, height: 860 });
    const box = await boxOf();
    expect(Math.round(box.x), `left at ${width}`).toBe(0);
    expect(Math.round(box.width), `width at ${width}`).toBe(width);
    expect(Math.round(box.y + box.height), `bottom at ${width}`).toBe(860);
  }

  // A test browser has no on-screen keyboard, so pretend one takes 380 px.
  await page.evaluate(() => {
    const view = window.visualViewport;
    Object.defineProperty(view, "height", { value: 480 });
    view.dispatchEvent(new Event("resize"));
  });
  const box = await boxOf();
  expect(box.y).toBeGreaterThanOrEqual(0);
  expect(Math.round(box.y + box.height)).toBe(480);
  await expect(chat.getByRole("button", { name: "Close chat" })).toBeInViewport();
});
