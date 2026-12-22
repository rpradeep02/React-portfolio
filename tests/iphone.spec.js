import { expect, test } from "@playwright/test";

const PAGES = ["/", "/writing", "/writing/sample-post", "/work/conversation-sync", "/crm-demo"];

test.beforeEach(async ({ page }) => {
  // A test must never send a real email.
  await page.route("**/api.emailjs.com/**", (route) => route.abort());
});

// How far the page can be scrolled sideways, in pixels.
const sidewaysScroll = (page) =>
  page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth
  );

for (const path of PAGES) {
  test(`no horizontal scroll on ${path}`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

    // Walk down the page: sections slide in, and the Earth loads near the end.
    const step = page.viewportSize().height / 2;
    const pageHeight = () => page.evaluate(() => document.documentElement.scrollHeight);
    for (let top = 0; top < (await pageHeight()); top += step) {
      await page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), top);
      await page.waitForTimeout(150);
      expect(await sidewaysScroll(page), `scrolled to ${top}px`).toBeLessThanOrEqual(0);
    }
  });
}

test("every nav link reaches its section", async ({ page }) => {
  // Six links, each with a full-page smooth scroll.
  test.slow();
  await page.goto("/");

  const menuButton = page.getByRole("button", { name: /menu/i });
  const menu = page.locator("#mobile-menu");
  // Read from the page, so a new link is covered without editing this test.
  const links = await menu.locator("a").evaluateAll((anchors) =>
    anchors.map((a) => ({ name: a.textContent, href: a.getAttribute("href") }))
  );
  expect(links.map((link) => link.name)).toEqual(
    expect.arrayContaining(["About", "Experience", "Skills", "Work", "Contact"])
  );

  for (const { name, href } of links) {
    await test.step(name, async () => {
      await page.goto("/");
      await menuButton.tap();
      await menu.getByRole("link", { name, exact: true }).tap();

      await expect(menu).toBeHidden();
      await expect.poll(() => new URL(page.url()).pathname + new URL(page.url()).hash).toBe(href);

      if (!href.startsWith("/#")) {
        await expect(page.getByRole("heading", { level: 1 })).toHaveText(`${name}.`);
        return;
      }

      // The section's anchor is at the top of the screen, or the page cannot
      // scroll any further and the anchor is on screen.
      await expect
        .poll(
          () =>
            page.locator(`#${href.slice(2)}`).evaluate((anchor) => {
              const { top } = anchor.getBoundingClientRect();
              const atEnd =
                window.innerHeight + window.scrollY >=
                document.documentElement.scrollHeight - 2;
              return Math.abs(top) <= 5 || (atEnd && top >= 0 && top < window.innerHeight);
            }),
          { message: `#${href.slice(2)} should be in view`, timeout: 15_000 }
        )
        .toBe(true);
    });
  }
});

test("contact form shows errors on empty submit", async ({ page }) => {
  const emails = [];
  page.on("request", (request) => {
    if (request.url().includes("api.emailjs.com")) emails.push(request.url());
  });

  await page.goto("/#contact");
  const form = page.locator("form");
  const send = form.getByRole("button", { name: "Send" });
  await send.tap();

  await expect(form.getByText("Please enter your name.")).toBeVisible();
  await expect(form.getByText("Please enter your email.")).toBeVisible();
  await expect(form.getByText("Please write a message.")).toBeVisible();
  await expect(form.getByRole("status")).toHaveText("Please check the fields marked above.");

  const name = form.getByRole("textbox", { name: "Your Name" });
  await expect(name).toHaveAttribute("aria-invalid", "true");
  await expect(name).toBeFocused();

  // Typing clears that field's message; a malformed address gets its own.
  await name.fill("Test Person");
  await expect(form.getByText("Please enter your name.")).toBeHidden();
  await form.getByRole("textbox", { name: "Your email" }).fill("not-an-email");
  await send.tap();
  await expect(form.getByText("Please enter a valid email address.")).toBeVisible();

  expect(emails).toEqual([]);
});
