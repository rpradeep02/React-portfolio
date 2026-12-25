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

test("a shared link has a real address and picture", async ({ page }) => {
  const site = "https://pradeep-3d-portfolio.vercel.app/";
  const read = (selector) => page.locator(selector).getAttribute("content");
  expect(await read('meta[property="og:url"]')).toBe(site);

  const picture = await read('meta[property="og:image"]');
  expect(await read('meta[name="twitter:image"]')).toBe(picture);
  expect(picture.startsWith(site)).toBe(true);

  // A missing file would come back as the home page, so load it as a picture.
  const size = await page.evaluate(async (src) => {
    const image = new Image();
    image.src = src;
    await image.decode();
    return [image.naturalWidth, image.naturalHeight];
  }, new URL(picture).pathname);
  expect(size).toEqual([1200, 630]);

  for (const file of ["/robots.txt", "/sitemap.xml"]) {
    expect(await (await page.request.get(file)).text()).toContain(site);
  }
});

test.describe("the Earth", () => {
  const opacity = (locator) =>
    locator.evaluate((el) => {
      let value = 1;
      for (let node = el; node; node = node.parentElement) value *= Number(getComputedStyle(node).opacity);
      return value;
    });
  const goToEarth = async (page) => {
    await page.locator("#contact").evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
    return { picture: page.getByRole("img", { name: "Stylised planet" }), canvas: page.locator(".earth-box canvas") };
  };

  test("the 3D one takes over from the picture once it is drawn", async ({ page }) => {
    const { picture, canvas } = await goToEarth(page);
    await expect.poll(() => opacity(canvas), { timeout: 20_000 }).toBe(1);
    expect(await opacity(picture)).toBe(0);
  });

  const broken = {
    "3D is not available": () => {
      const getContext = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (type, ...rest) {
        return type.includes("webgl") ? null : getContext.call(this, type, ...rest);
      };
    },
    "3D runs but draws nothing": () => {
      WebGL2RenderingContext.prototype.drawElements = () => {};
      WebGL2RenderingContext.prototype.drawArrays = () => {};
    },
  };
  for (const [problem, breakIt] of Object.entries(broken)) {
    test(`the picture stays when ${problem}`, async ({ page }) => {
      await page.addInitScript(breakIt);
      await page.reload();
      const { picture } = await goToEarth(page);
      await page.waitForTimeout(4000); // Longer than the 3D one needs.
      expect(await opacity(picture)).toBe(1);
      await expect(picture).toBeInViewport();
    });
  }
});

test.describe("the contact form", () => {
  const send = async (page) => {
    await page.locator("#contact").evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
    await page.getByLabel("Your Name").fill("Asha Test");
    await page.getByLabel("Your email").fill("asha@example.com");
    await page.getByLabel("Your Message").fill("Hello & welcome?\nLine two");
    await page.getByRole("button", { name: "Send", exact: true }).click();
  };
  // EmailJS is faked: a test must never send a real email.
  const fakeEmailJS = (page, sent, status) =>
    page.route("**/api.emailjs.com/**", (route) => {
      sent.push(route.request().postDataJSON());
      return route.fulfill({ status, body: status === 200 ? "OK" : "The recipients address is empty" });
    });

  test("sends the message to Pradeep, with the visitor's address to reply to", async ({ page }) => {
    const sent = [];
    await fakeEmailJS(page, sent, 200);
    await send(page);
    await expect(page.getByText("Thank you. I will get back to you")).toBeVisible();
    expect(sent).toHaveLength(1);
    expect(sent[0].template_params).toMatchObject({
      to_email: "rpradeep.kumar@outlook.com",
      reply_to: "asha@example.com",
      from_name: "Asha Test",
      message: "Hello & welcome?\nLine two",
    });
  });

  test("keeps the message when sending fails, ready for the visitor's own email app", async ({ page }) => {
    await fakeEmailJS(page, [], 422);
    await send(page);
    const link = page.getByRole("link", { name: "Send it from your own email app" });
    await expect(link).toBeVisible();
    const mail = new URL(await link.getAttribute("href"));
    expect(mail.pathname).toBe("rpradeep.kumar@outlook.com");
    expect(mail.searchParams.get("subject")).toBe("Message from Asha Test");
    expect(mail.searchParams.get("body")).toBe("Hello & welcome?\nLine two");
    await expect(page.getByLabel("Your Message")).toHaveValue("Hello & welcome?\nLine two");
  });
});
