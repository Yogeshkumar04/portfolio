/* eslint-disable @typescript-eslint/no-require-imports -- Node CommonJS audit/test entry point. */
/* Run with NODE_PATH pointing to installed @playwright/test and @axe-core/playwright. */
const { chromium, expect } = require("@playwright/test");
const { default: AxeBuilder } = require("@axe-core/playwright");
const fs = require("node:fs");
const base = process.env.AUDIT_URL || "http://127.0.0.1:3000";
const out = "artifacts/theme-audit";
fs.mkdirSync(`${out}/after`, { recursive: true });
const themes = [
    "obsidian",
    "porcelain",
    "midnight",
    "emerald",
    "editorial",
    "original",
  ],
  routes = [
    "/",
    "/projects",
    "/research",
    "/publications",
    "/resume",
    "/contact",
  ];
const sizes = [
  [375, 812],
  [390, 844],
  [768, 1024],
  [1440, 900],
  [1920, 1080],
];
let results = [],
  issues = [],
  errors = [],
  checks = [];
(async () => {
  const b = await chromium.launch();
  for (const theme of themes) {
    const context = await b.newContext({ reducedMotion: "reduce" });
    await context.addInitScript(
      (t) => localStorage.setItem("portfolio-theme", t),
      theme,
    );
    const p = await context.newPage();
    p.on("pageerror", (e) => errors.push({ theme, message: e.message }));
    p.on("console", (e) => {
      if (e.type() === "error") errors.push({ theme, message: e.text() });
    });
    for (const route of routes) {
      await p.setViewportSize({ width: 1440, height: 900 });
      let response = await p.goto(base + route);
      await p.evaluate(() => document.fonts.ready);
      await expect(
        p.getByRole("button", { name: "Choose theme", exact: true }),
      ).toHaveCount(1);
      await expect(p.locator("h1")).toHaveCount(1);
      await expect(p.locator("html")).toHaveAttribute("data-theme", theme);
      if (response.status() !== 200)
        throw Error(`${route} HTTP ${response.status()}`);
      for (const [width, height] of sizes) {
        await p.setViewportSize({ width, height });
        let overflow = await p.evaluate(
          () => document.documentElement.scrollWidth > innerWidth + 1,
        );
        if (overflow) issues.push({ theme, route, width, issue: "overflow" });
        if (width === 390 || width === 1440 || route === "/") {
          await p.screenshot({
            path: `${out}/after/${theme}-${route === "/" ? "home" : route.slice(1)}-${width}.png`,
            fullPage: true,
            animations: "disabled",
          });
        }
        results.push({ theme, route, width, height, overflow });
        if (width === 390 || width === 1440) {
          let a = await new AxeBuilder({ page: p })
            .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
            .analyze();
          for (const v of a.violations)
            issues.push({
              theme,
              route,
              width,
              id: v.id,
              impact: v.impact,
              nodes: v.nodes.map((n) => ({
                target: n.target,
                summary: n.failureSummary,
              })),
            });
        }
      }
    }
    await context.close();
    fs.writeFileSync(
      `${out}/test-results.json`,
      JSON.stringify({ results, issues, errors, checks }, null, 2),
    );
    console.log(`Completed ${theme}`);
  }
  const c = await b.newContext({ viewport: { width: 390, height: 844 } });
  const p = await c.newPage();
  await p.goto(base);
  await expect(p.locator("html")).toHaveAttribute("data-theme", "original");
  let trigger = p.getByRole("button", { name: "Choose theme", exact: true });
  await trigger.focus();
  await p.keyboard.press("Enter");
  await expect(p.getByRole("menuitemradio")).toHaveCount(6);
  await expect(
    p.getByRole("menuitemradio", { name: "Original" }),
  ).toBeFocused();
  await p.keyboard.press("End");
  await expect(
    p.getByRole("menuitemradio", { name: "Original" }),
  ).toBeFocused();
  await p.keyboard.press("Home");
  await p.keyboard.press("ArrowUp");
  await expect(
    p.getByRole("menuitemradio", { name: "Original" }),
  ).toBeFocused();
  await p.keyboard.press("Space");
  await expect(p.locator("html")).toHaveAttribute("data-theme", "original");
  await expect(trigger).toBeFocused();
  await p.reload();
  await expect(p.locator("html")).toHaveAttribute("data-theme", "original");
  await trigger.click();
  await p.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await expect(p.getByRole("menu")).toHaveCount(0);
  await trigger.click();
  await p.mouse.click(10, 400);
  await expect(p.getByRole("menu")).toHaveCount(0);
  checks.push(
    "default, six options, End/Home/wrap, Space, Escape, focus restoration, outside click and reload persistence",
  );
  await p.getByRole("button", { name: "Open menu", exact: true }).click();
  await p
    .getByRole("navigation", { name: "Mobile navigation" })
    .getByRole("link", { name: "Contact", exact: true })
    .click();
  await expect(p).toHaveURL(base + "/contact");
  await expect(p.locator("html")).toHaveAttribute("data-theme", "original");
  await expect(
    p.getByRole("button", { name: "Open menu", exact: true }),
  ).toBeVisible();
  checks.push("mobile navigation and client-navigation theme persistence");
  await p.evaluate(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async (value) => {
          window.__copied = value;
        },
      },
      configurable: true,
    });
  });
  await p.getByRole("button", { name: "Copy email", exact: true }).click();
  await expect(p.getByRole("status")).toHaveText("Email address copied.");
  if (
    (await p.evaluate(() => window.__copied)) !== "itsyogeshkumar23@gmail.com"
  )
    throw Error("Incorrect clipboard");
  await p.reload();
  await p.evaluate(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async () => {
          throw Error("denied");
        },
      },
      configurable: true,
    });
  });
  await p.getByRole("button", { name: "Copy email", exact: true }).click();
  await expect(
    p.getByRole("textbox", { name: "Email address to copy manually" }),
  ).toHaveValue("itsyogeshkumar23@gmail.com");
  await expect(
    p.getByRole("link", { name: "Email Me", exact: true }),
  ).toHaveAttribute("href", "mailto:itsyogeshkumar23@gmail.com");
  checks.push(
    "email link, clipboard success and denied-clipboard manual fallback",
  );
  await p.evaluate(() => {
    Storage.prototype.setItem = () => {
      throw Error("disabled");
    };
  });
  await trigger.click();
  await p.getByRole("menuitemradio", { name: "Midnight" }).click();
  await expect(p.locator("html")).toHaveAttribute("class", /dark/);
  checks.push(
    "dark class synchronization and selection with blocked storage writes",
  );
  await c.close();
  // Inspect initial rendered frame with a stored light theme before React hydration.
  const light = await b.newContext();
  await light.addInitScript(() => {
    localStorage.setItem("portfolio-theme", "porcelain");
    requestAnimationFrame(() => {
      window.__firstTheme = document.documentElement.dataset.theme;
    });
  });
  const lp = await light.newPage();
  await lp.goto(base);
  await expect(lp.locator("html")).toHaveAttribute("data-theme", "porcelain");
  if ((await lp.evaluate(() => window.__firstTheme)) !== "porcelain")
    throw Error("Incorrect initial theme frame");
  checks.push("stored light theme applied on initial animation frame");
  await light.close();
  const nojs = await b.newContext({ javaScriptEnabled: false });
  let np = await nojs.newPage();
  await np.goto(base);
  await expect(np.locator("html")).toHaveAttribute("data-theme", "original");
  await expect(np.locator("h1:visible")).toHaveText("Yogesh Kumar Bandhe");
  checks.push("server-rendered content and default theme without JavaScript");
  await nojs.close();
  fs.writeFileSync(
    `${out}/test-results.json`,
    JSON.stringify(
      {
        timestamp: new Date().toISOString(),
        base,
        results,
        checks,
        issues,
        errors,
      },
      null,
      2,
    ),
  );
  await b.close();
  console.log(
    JSON.stringify({
      layouts: results.length,
      checks: checks.length,
      issues: issues.length,
      errors: errors.length,
    }),
  );
  if (issues.length || errors.length) process.exitCode = 1;
})().catch((e) => {
  fs.writeFileSync(`${out}/test-failure.txt`, e.stack);
  console.error(e);
  process.exitCode = 1;
});
