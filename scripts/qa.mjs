import { chromium } from "@playwright/test";
import fs from "node:fs";
fs.mkdirSync("test-results", { recursive: true });
const browser = await chromium.launch({ channel: "msedge", headless: true, args: ["--disable-gpu", "--disable-dev-shm-usage"] });
const page = await browser.newPage({
  viewport: { width: 1440, height: 1000 },
  reducedMotion: "reduce",
});
page.setDefaultTimeout(60000); const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
const results = [];
const base = "http://127.0.0.1:5173";
for (const path of ["/", "/about", "/services", "/portfolio", "/contact"]) {
  await page.goto(base + path);
  await page.waitForSelector("h1");
  await page.locator("h1").evaluate((el) => el.scrollIntoView());
  results.push({
    path,
    title: await page.title(),
    heading: await page.locator("h1").innerText(),
    overflow: await page.evaluate(
      () => document.documentElement.scrollWidth > innerWidth,
    ),
  });
}
await page.goto(base + "/");
await page.screenshot({ path: "test-results/home-desktop.png", fullPage: true });
await page.goto(base + "/portfolio");
if ((await page.locator(".project-card").count()) !== 30)
  throw Error("Expected 30 portfolio cards");
for (const category of [
  "AI Applications",
  "AI Agents",
  "Voice AI",
  "Websites",
  "Full-Stack",
  "SaaS",
  "Automation",
  "CRM and Integrations",
]) {
  await page.getByRole("button", { name: category, exact: true }).click();
  if ((await page.locator(".project-card").count()) === 0)
    throw Error("Empty category " + category);
}
await page.getByRole("button", { name: "All Projects", exact: true }).click();
await page.getByRole("searchbox").fill("voice receptionist");
if ((await page.locator(".project-card").count()) !== 1)
  throw Error("Search failed");
await page.locator(".project-card").first().click();
await page.getByRole("dialog").waitFor({ state: "visible" });
if (
  !(await page
    .getByRole("dialog")
    .getByText("The proposed solution")
    .isVisible())
)
  throw Error("Missing project details");
await page.keyboard.press("Escape");
await page.getByRole("dialog").waitFor({ state: "detached" });
await page.getByRole("button", { name: "Open Elijah’s AI Assistant" }).click();
await page
  .getByRole("button", { name: "AI Voice Agents", exact: true })
  .click();
await page
  .getByRole("link", { name: "Explore voice AI", exact: true })
  .waitFor();
await page
  .getByRole("button", { name: "Close assistant", exact: true })
  .last()
  .click();
await page.goto(base + "/contact");
await page.getByLabel("Full name").fill("QA Test");
await page.getByLabel("Email address").fill("test@example.com");
await page
  .getByLabel("Service required")
  .selectOption({ label: "AI Websites & Applications" });
await page
  .getByLabel("A little about your project")
  .fill("Local preview test of inquiry validation and delivery states.");
await page.getByLabel("Preferred contact method").selectOption("WhatsApp");
if (!(await page.getByLabel("Your WhatsApp number").isVisible()))
  throw Error("Missing callback number");
await page.getByLabel("Your WhatsApp number").fill("+2340000000000");
await page.getByRole("button", { name: "Send Project Inquiry" }).click();
await page.getByRole("alert").waitFor();
if (!(await page.getByRole("alert").innerText()).includes("preview"))
  throw Error("Unexpected preview submit state");
for (const width of [390, 768]) {
  await page.setViewportSize({ width, height: 844 });
  for (const path of ["/", "/about", "/services", "/portfolio", "/contact"]) {
    await page.goto(base + path);
    await page.waitForSelector("h1");
    if (
      await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      )
    )
      throw Error("Overflow " + path + " at " + width);
  }
}
await page.setViewportSize({ width: 390, height: 844 });
await page.goto(base + "/");
await page.getByRole("button", { name: "Open menu" }).click();
await page
  .getByRole("navigation", { name: "Main navigation" })
  .getByRole("link", { name: "Portfolio", exact: true })
  .click();
await page.waitForURL("**/portfolio");
await page.goto(base + "/");
await page.screenshot({ path: "test-results/home-mobile.png", fullPage: true });
await page.goto(base + "/unknown-page");
if (!(await page.locator("h1").innerText()).includes("built here"))
  throw Error("Missing custom 404");
await browser.close();
if (errors.length) throw Error("Browser errors: " + errors.join("; "));
fs.writeFileSync(
  "test-results/qa-results.json",
  JSON.stringify(
    {
      results,
      checks: [
        "5 routes desktop/tablet/mobile without overflow",
        "30 project records",
        "8 category filters",
        "project search",
        "modal contents and Escape close",
        "assistant quick reply and close",
        "contact fields and preview delivery guard",
        "mobile navigation",
        "custom 404",
        "no runtime errors",
      ],
      errors,
    },
    null,
    2,
  ),
);
console.log("PASS", JSON.stringify(results));


