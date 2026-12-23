import { expect, test } from "@playwright/test";

// Runs in Chrome. It once let the tilted cards further down the page catch every
// click on the first screen, while Safari was fine.

test.beforeEach(async ({ page, context }) => {
  // Nothing outside the site is opened for real.
  await context.route(/github\.com|linkedin\.com|credly\.com|emailjs\.com/, (route) =>
    route.fulfill({ body: "opened" }),
  );
  await page.goto("/");
});

for (const [name, address] of [
  ["GitHub", /^https:\/\/github\.com\//],
  ["LinkedIn", /^https:\/\/www\.linkedin\.com\//],
]) {
  test(`${name} opens in a new tab`, async ({ page, context }) => {
    const opened = context.waitForEvent("page");
    await page.locator("main").getByRole("link", { name, exact: true }).first().click();
    await expect(await opened).toHaveURL(address);
  });
}

test("View certificate opens the badge in a new tab", async ({ page, context }) => {
  // The section fades in when a visitor reaches it.
  await page.getByRole("link", { name: "See my skills" }).click();
  const opened = context.waitForEvent("page");
  await page.getByRole("link", { name: /Claude Certified Architect/ }).click();
  await expect(await opened).toHaveURL(/^https:\/\/www\.credly\.com\/badges\//);
});

test("Resume and Email can be clicked", async ({ page }) => {
  // trial: checks that the click would reach the link, without following it.
  await page.getByRole("link", { name: "Resume", exact: true }).click({ trial: true });
  await page.getByRole("link", { name: "Email", exact: true }).click({ trial: true });
});

test("a card never catches a click outside itself", async ({ page }) => {
  const caught = await page.evaluate(async () => {
    const wrong = [];
    const height = document.documentElement.scrollHeight;
    for (let top = 0; top < height; top += innerHeight / 2) {
      window.scrollTo({ top, behavior: "instant" });
      await new Promise((done) => setTimeout(done, 120));
      for (let x = 20; x < innerWidth; x += innerWidth / 12) {
        for (let y = 10; y < innerHeight; y += innerHeight / 12) {
          const card = document.elementFromPoint(x, y)?.closest(".live-card");
          if (!card) continue;
          // A tilted card reaches a little past its place in the page.
          const box = card.getBoundingClientRect();
          const near = 150;
          if (x < box.left - near || x > box.right + near || y < box.top - near || y > box.bottom + near) {
            wrong.push(`scroll ${Math.round(top)}, point ${Math.round(x)},${Math.round(y)}`);
          }
        }
      }
    }
    return wrong;
  });
  expect(caught).toEqual([]);
});

test("nothing covers a link or button once it is on screen", async ({ page }) => {
  // Every link and button in turn, on a machine that may be slow.
  test.setTimeout(90_000);
  const covered = await page.evaluate(async () => {
    const wrong = [];
    const items = [...document.querySelectorAll("main a, main button")];
    // Checked before scrolling: the first screen fades out as you scroll.
    const firstScreen = items.filter((item) => item.getBoundingClientRect().bottom <= innerHeight);
    for (const item of items) {
      // Sections fade in, and pictures that load late can move the page. So give
      // each one 5 seconds to become clickable: something in the way stays there.
      const deadline = performance.now() + 5000;
      let top;
      do {
        if (!firstScreen.includes(item)) item.scrollIntoView({ block: "center", behavior: "instant" });
        await new Promise((done) => setTimeout(done, 100));
        const box = item.getBoundingClientRect();
        top = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2);
      } while (!item.contains(top) && performance.now() < deadline);
      if (!item.contains(top)) wrong.push(`${item.getAttribute("aria-label") ?? item.textContent}: ${top?.className}`);
    }
    return wrong;
  });
  expect(covered).toEqual([]);
});
