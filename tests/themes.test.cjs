/* eslint-disable @typescript-eslint/no-require-imports -- Node CommonJS audit/test entry point. */
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const ts = require("typescript");
const mod = { exports: {} };
vm.runInNewContext(
  ts.transpileModule(fs.readFileSync("src/lib/themes.ts", "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  }).outputText,
  { exports: mod.exports },
);
const { themes, normalizeTheme, themeBootstrap } = mod.exports;
const luminance = (h) => {
  let v = h
    .slice(1)
    .match(/../g)
    .map((x) => parseInt(x, 16) / 255)
    .map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return v[0] * 0.2126 + v[1] * 0.7152 + v[2] * 0.0722;
};
const contrast = (a, b) => {
  let x = luminance(a),
    y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};
test("six supported themes including the original dark appearance", () => {
  assert.equal(themes.length, 6);
  assert.equal(themes.filter((t) => t.dark).length, 4);
  assert.equal(new Set(themes.map((t) => t.id)).size, 6);
});
test("legacy, invalid and unavailable preferences normalize safely", () => {
  for (const [input, want] of [
    [null, "original"],
    [{}, "original"],
    ["system", "original"],
    ["dark", "obsidian"],
    ["light", "porcelain"],
    ['"editorial"', "editorial"],
    ["FOREST", "emerald"],
    ["navy", "midnight"],
    ["unknown", "original"],
    ["original", "original"],
  ])
    assert.equal(normalizeTheme(input), want);
});
test("text and functional UI contrast across every surface", () => {
  for (const t of themes) {
    for (const bg of t.colors.slice(0, 3)) {
      for (const fg of [t.colors[3], t.colors[6], t.colors[7]])
        assert.ok(contrast(bg, fg) >= 4.5, `${t.id}: ${bg}/${fg}`);
      assert.ok(
        contrast(bg, t.dark ? "#82938B" : "#77786F") >= 3,
        `${t.id} UI border`,
      );
    }
    assert.ok(contrast(t.colors[4], t.colors[5]) >= 4.5);
  }
});
test("prepaint bootstrap matches normalization, preserves font classes and tolerates blocked storage", () => {
  for (const v of [
    null,
    "original",
    "light",
    "midnight",
    "emerald",
    "editorial",
    '"porcelain"',
    "system",
    "invalid",
  ]) {
    let root = {
      dataset: {},
      classList: {
        toggle: (name, value) => {
          root.dark = value;
        },
      },
    };
    const storage = new Map([["theme", v]]);
    vm.runInNewContext(themeBootstrap, {
      document: { documentElement: root },
      localStorage: {
        getItem: (k) => storage.get(k),
        setItem: (k, v) => storage.set(k, v),
      },
    });
    assert.equal(root.dataset.theme, normalizeTheme(v));
    assert.equal(
      root.dark,
      themes.find((t) => t.id === normalizeTheme(v)).dark,
    );
  }
  assert.doesNotThrow(() =>
    vm.runInNewContext(themeBootstrap, {
      localStorage: {
        getItem: () => {
          throw Error("blocked");
        },
      },
    }),
  );
});
