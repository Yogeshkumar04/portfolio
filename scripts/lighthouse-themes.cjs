/* eslint-disable @typescript-eslint/no-require-imports -- Node CommonJS audit entry point. */
const { chromium } = require("@playwright/test");
const fs = require("node:fs");
const { pathToFileURL } = require("node:url");
(async () => {
  const { default: lighthouse } = await import(
    pathToFileURL(require.resolve("lighthouse/core/index.js")).href
  );
  const context = await chromium.launchPersistentContext(
    "/private/tmp/portfolio-theme-lighthouse",
    {
      headless: true,
      args: ["--remote-debugging-port=9222"],
      viewport: { width: 390, height: 844 },
    },
  );
  try {
    const page = context.pages()[0];
    const base = process.env.AUDIT_URL || "http://127.0.0.1:3000";
    await page.goto(base);
    let summary = [];
    for (const theme of [
      "obsidian",
      "porcelain",
      "midnight",
      "emerald",
      "editorial",
      "original",
    ]) {
      await page.evaluate(
        (t) => localStorage.setItem("portfolio-theme", t),
        theme,
      );
      const report = await lighthouse(base, {
        port: 9222,
        logLevel: "error",
        disableStorageReset: true,
        onlyCategories: [
          "performance",
          "accessibility",
          "best-practices",
          "seo",
        ],
      });
      fs.writeFileSync(
        `artifacts/theme-audit/lighthouse-${theme}.json`,
        JSON.stringify(report.lhr, null, 2),
      );
      summary.push({
        theme,
        scores: Object.fromEntries(
          Object.entries(report.lhr.categories).map(([k, v]) => [
            k,
            Math.round(v.score * 100),
          ]),
        ),
        metrics: Object.fromEntries(
          [
            "first-contentful-paint",
            "largest-contentful-paint",
            "total-blocking-time",
            "cumulative-layout-shift",
            "speed-index",
          ].map((k) => [k, report.lhr.audits[k].numericValue]),
        ),
      });
      console.log(theme, summary.at(-1));
    }
    fs.writeFileSync(
      "artifacts/theme-audit/lighthouse-summary.json",
      JSON.stringify(summary, null, 2),
    );
  } finally {
    await context.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
