/* eslint-disable @typescript-eslint/no-require-imports -- Node CommonJS audit entry point. */
const { chromium, expect } = require("@playwright/test");
const { default: AxeBuilder } = require("@axe-core/playwright");
const fs = require("fs");
(async () => {
  let b = await chromium.launch(),
    c = await b.newContext({ viewport: { width: 375, height: 812 } }),
    p = await c.newPage(),
    other = await c.newPage(),
    results = [];
  await p.goto("http://127.0.0.1:3000/contact");
  await other.goto("http://127.0.0.1:3000/projects");
  for (const theme of [
    "Obsidian",
    "Porcelain",
    "Midnight",
    "Emerald",
    "Editorial",
    "Original",
  ]) {
    let trigger = p.getByRole("button", { name: "Choose theme" });
    await trigger.click();
    await p.getByRole("menuitemradio", { name: theme }).focus();
    await p.keyboard.press("Enter");
    await expect(other.locator("html")).toHaveAttribute(
      "data-theme",
      theme.toLowerCase(),
    );
    await trigger.click();
    let rect = await p.getByRole("menu").boundingBox();
    if (rect.x < 0 || rect.x + rect.width > 375)
      throw Error("Menu outside viewport");
    await p.evaluate(() =>
      Promise.all(document.getAnimations().map((a) => a.finished)),
    );
    let a = await new AxeBuilder({ page: p })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    if (a.violations.length) throw Error(JSON.stringify(a.violations));
    await p.keyboard.press("Tab");
    await expect(p.getByRole("menu")).toHaveCount(0);
    results.push(
      `${theme}: Enter activation, other-tab sync, menu bounds, menu axe, Tab dismissal`,
    );
  }
  await c.close();
  let denied = await b.newContext();
  await denied.addInitScript(() => {
    Storage.prototype.getItem = () => {
      throw Error("denied");
    };
    Storage.prototype.setItem = () => {
      throw Error("denied");
    };
  });
  let d = await denied.newPage();
  await d.goto("http://127.0.0.1:3000");
  await expect(d.locator("html")).toHaveAttribute("data-theme", "original");
  await d.getByRole("button", { name: "Choose theme" }).click();
  await d.getByRole("menuitemradio", { name: "Editorial" }).click();
  await expect(d.locator("html")).toHaveAttribute("data-theme", "editorial");
  results.push(
    "Blocked storage reads and writes: safe initial default, working selection",
  );
  await denied.close();
  await b.close();
  fs.writeFileSync(
    "artifacts/theme-audit/extra-interactions.json",
    JSON.stringify(results, null, 2),
  );
  console.log(results);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
