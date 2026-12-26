/* eslint-disable @typescript-eslint/no-require-imports -- Node CommonJS audit entry point. */
const { chromium, expect } = require("@playwright/test");
const { default: AxeBuilder } = require("@axe-core/playwright");
const fs = require("fs");
(async () => {
  let b = await chromium.launch(),
    c = await b.newContext({ viewport: { width: 1440, height: 900 } }),
    p = await c.newPage(),
    errors = [],
    issues = [],
    layouts = 0,
    scans = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (e) => {
    if (e.type() === "error") errors.push(e.text());
  });
  await p.goto("http://127.0.0.1:3000");
  await p.getByRole("button", { name: "Choose theme" }).click();
  await p.getByRole("menuitemradio", { name: "Original", exact: true }).click();
  await expect(p.locator("[data-original-effects]")).toHaveCount(1);
  await expect(
    p.getByRole("heading", { name: "Yogesh Kumar Bandhe", exact: true }),
  ).toBeVisible();
  await expect(
    p.getByRole("link", { name: "View Projects", exact: true }),
  ).toBeVisible();
  await p.mouse.move(1000, 400);
  await p.waitForTimeout(250);
  await p.screenshot({
    path: "artifacts/theme-audit/after/restored-original-hero-1440.png",
  });
  for (const route of [
    "/",
    "/projects",
    "/research",
    "/publications",
    "/resume",
    "/contact",
  ]) {
    await p.goto("http://127.0.0.1:3000" + route);
    await expect(p.locator("html")).toHaveAttribute("data-theme", "original");
    await expect(p.locator("main:visible")).toHaveCount(1);
    await p.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) {
        scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 20));
      }
      scrollTo(0, 0);
    });
    await p.waitForTimeout(850);
    for (const [width, height] of [
      [375, 812],
      [390, 844],
      [768, 1024],
      [1440, 900],
      [1920, 1080],
    ]) {
      await p.setViewportSize({ width, height });
      if (
        await p.evaluate(
          () => document.documentElement.scrollWidth > innerWidth + 1,
        )
      )
        issues.push({ route, width, issue: "overflow" });
      layouts++;
      if (width === 390 || width === 1440) {
        await p.screenshot({
          path: `artifacts/theme-audit/after/restored-original-${route === "/" ? "home" : route.slice(1)}-${width}.png`,
          fullPage: true,
        });
        let a = await new AxeBuilder({ page: p })
          .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
          .analyze();
        scans.push({
          route,
          width,
          violations: a.violations.map((v) => ({
            id: v.id,
            nodes: v.nodes.map((n) => n.target),
          })),
        });
      }
    }
  }
  for (const theme of [
    "Obsidian",
    "Porcelain",
    "Midnight",
    "Emerald",
    "Editorial",
  ]) {
    await p.getByRole("button", { name: "Choose theme" }).click();
    await p.getByRole("menuitemradio", { name: theme, exact: true }).click();
    await expect(p.locator("[data-original-effects]")).toHaveCount(0);
    await expect(p.locator(".original-layout")).toHaveCount(0);
    await expect(p.locator("main:visible")).toHaveCount(1);
    await p.goto("http://127.0.0.1:3000");
    await expect(
      p.getByRole("heading", { name: "Yogesh Kumar Bandhe", exact: true }),
    ).toBeVisible();
    if (theme === "Obsidian")
      await p.screenshot({
        path: "artifacts/theme-audit/after/restored-obsidian-hero-1440.png",
      });
  }
  await p.getByRole("button", { name: "Choose theme" }).click();
  await p.getByRole("menuitemradio", { name: "Original", exact: true }).click();
  await p.reload();
  await expect(p.locator("html")).toHaveAttribute("data-theme", "original");
  await expect(p.locator("[data-original-effects]")).toHaveCount(1);
  await expect(p.locator("#selected-work")).toHaveCount(1);
  await p
    .getByRole("link", { name: "Explore selected work", exact: true })
    .click();
  await expect(p).toHaveURL(/#selected-work$/);
  await expect(p.locator("#selected-work")).toBeInViewport();
  await expect(
    p.getByRole("link", { name: "View Projects", exact: true }),
  ).toBeVisible();
  fs.writeFileSync(
    "artifacts/theme-audit/restored-original-results.json",
    JSON.stringify(
      {
        layouts,
        issues,
        errors,
        scans,
        switching:
          "all five modern themes remove original markup and effects; original persists on reload",
      },
      null,
      2,
    ),
  );
  console.log({
    layouts,
    issues,
    errors,
    axe: scans.filter((s) => s.violations.length),
  });
  await b.close();
  if (issues.length || errors.length) process.exitCode = 1;
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
