import { expect, test } from "@playwright/test";

// The CRM page in local development. A stand-in answers for Rails, so this needs no
// backend. The real permission tests are in the crm-agent repo.
const PRIYA = { id: 2, name: "Priya Nair", role: "rep", company: "Acme" };
const SCRIPT_NOTE = "<script>window.noteRan = true</script><img src=x onerror='window.noteRan = true'>";

const daysAgo = (days) => new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();

const fakeRails = async (page) => {
  let user = null;
  const deal = {
    id: 7, name: "Bluefern Bakery: Team plan", account: "Bluefern Bakery", owner: PRIYA.name,
    status: "open", amount: 5000, last_activity_at: daysAgo(75),
    notes: [{ id: 1, author: PRIYA.name, body: SCRIPT_NOTE, created_at: daysAgo(75) }],
  };

  await page.route("http://localhost:3000/**", async (route) => {
    const request = route.request();
    const method = request.method();
    const { pathname } = new URL(request.url());
    const answer = (status, json) =>
      route.fulfill({
        status,
        contentType: "application/json",
        headers: {
          "Access-Control-Allow-Origin": "http://localhost:5183",
          "Access-Control-Allow-Credentials": "true",
          "Access-Control-Allow-Headers": "Content-Type",
          "Access-Control-Allow-Methods": "GET, POST, PATCH, DELETE",
        },
        body: json === undefined ? "" : JSON.stringify(json),
      });

    if (method === "OPTIONS") return answer(200);
    if (pathname === "/demo_users") return answer(200, [PRIYA]);
    if (pathname === "/session" && method === "POST") return answer(201, (user = PRIYA));
    if (!user) return answer(401, { error: "Please log in." });
    if (pathname === "/session") return answer(200, user);
    if (pathname === "/deals") return answer(200, [deal]);
    if (pathname !== "/deals/7") return answer(404, { error: "Not found." });
    if (method === "PATCH") {
      const change = request.postDataJSON().deal;
      if (!/^\d+$/.test(change.amount)) return answer(422, { errors: { amount: ["Amount is not a number"] } });
      Object.assign(deal, change, { amount: Number(change.amount), last_activity_at: daysAgo(0) });
    }
    return answer(200, deal);
  });
};

const openDeal = async (page) => {
  await page.goto("/crm-demo");
  await page.getByRole("button", { name: /Priya Nair/ }).tap();
  await page.getByRole("link", { name: /Bluefern Bakery/ }).tap();
  await expect(page.getByRole("heading", { name: "Bluefern Bakery: Team plan" })).toBeVisible();
};

test("a script in a note is shown as plain text and does not run", async ({ page }) => {
  await fakeRails(page);
  await openDeal(page);

  await expect(page.getByText(SCRIPT_NOTE)).toBeVisible();
  expect(await page.evaluate(() => window.noteRan)).toBeUndefined();
});

test("log in, open a stale deal, fix a mistake and save", async ({ page }) => {
  await fakeRails(page);
  await openDeal(page);
  await expect(page.getByText("Stale", { exact: true })).toBeVisible();

  const amount = page.getByRole("textbox", { name: "Amount in dollars" });
  await amount.fill("lots");
  await page.getByRole("button", { name: "Save" }).tap();
  await expect(page.getByText("Amount is not a number")).toBeVisible();

  await amount.fill("7500");
  await page.getByRole("combobox", { name: "Status" }).selectOption("won");
  await page.getByRole("button", { name: "Save" }).tap();
  await expect(page.getByText("Saved.")).toBeVisible();
  await expect(page.getByText("$7,500")).toBeVisible();
  await expect(page.getByText("Stale", { exact: true })).toBeHidden();

  await page.goBack();
  await expect(page.getByRole("heading", { name: "Your deals (1)" })).toBeVisible();
});

test("a deal this person may not see says so", async ({ page }) => {
  await fakeRails(page);
  await openDeal(page);
  await page.goto("/crm-demo?deal=999");
  await expect(page.getByText("Deal not found.")).toBeVisible();
});

test("says how to start Rails when it is not running", async ({ page }) => {
  await page.route("http://localhost:3000/**", (route) => route.abort());
  await page.goto("/crm-demo");
  await expect(page.getByRole("alert")).toContainText("ruby bin/dev");
});

test("no horizontal scroll on the deal page", async ({ page }) => {
  await fakeRails(page);
  await openDeal(page);
  const sideways = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth
  );
  expect(sideways).toBeLessThanOrEqual(0);
});
