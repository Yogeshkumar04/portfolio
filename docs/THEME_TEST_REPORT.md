# Theme test report

Final production validation: 26 December 2026, local Apple Silicon Chromium, Next.js 16.2.1 / React 19.2.4. No external deployment was performed.

## Executed checks

| Check                    | Result / evidence                                                                                                                                             |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ESLint                   | Pass; `artifacts/theme-audit/lint.txt`                                                                                                                        |
| TypeScript               | `npx tsc --noEmit` exited 0; output file empty on success                                                                                                     |
| Unit tests               | 4 passed; registry contract, migration, contrast, prepaint/storage handling; `unit-tests.txt`                                                                 |
| Production build         | `npx next build --webpack` passed; all six public pages statically prerendered; `production-build.txt`                                                        |
| Playwright layout matrix | 5 themes × 6 routes × 5 viewports = 150 passed; zero horizontal overflow                                                                                      |
| Axe                      | 60 full-page scans (all themes/routes at 390px and 1440px); zero WCAG A/AA/2.1/2.2 tagged violations in final run                                             |
| Browser errors           | Zero page errors or error-level console messages across matrix                                                                                                |
| Theme interactions       | Default, exactly one trigger/five options, arrow wrapping, Home/End, Space, Escape, focus return, outside click, reload and client navigation persistence     |
| Mobile & email           | Mobile navigation, correct mailto recipient, copied address feedback, denied-clipboard manual copy input                                                      |
| SSR / first paint        | Stored Porcelain observed on first animation frame; content/default Obsidian usable without JavaScript                                                        |
| Extended interactions    | Enter activation, other-tab synchronization, menu bounds at 375px, menu-open axe, Tab dismissal, fully denied storage reads/writes; `extra-interactions.json` |

Viewports: 375×812, 390×844, 768×1024, 1440×900, 1920×1080. All six existing routes tested: `/`, `/projects`, `/research`, `/publications`, `/resume`, `/contact`.

The matrix is reproducible with `scripts/theme-audit.cjs`, and reports its actual results to `test-results.json`. It uses reduced motion for deterministic screenshots; the separate interaction audit uses normal motion and waits for the 160ms transition before measuring contrast. The initial audit discovered an insufficient email-address target; the shared link now has a 44px minimum height and all 60 scans were rerun. An earlier outside-click test aimed underneath the open popover; the corrected test clicks outside its actual bounds.

## Lighthouse measurements

Lighthouse 12.8.2, local **production** home page, mobile emulation 412×823 / device scale 1.75, default simulated throttling. One run per theme, using a shared persistent browser profile with storage reset disabled so the selected theme survives. Profile/cache reuse means these are local lab observations, not independent cold-cache measurements or deployed-user Core Web Vitals. Full JSON reports include config, audits and screenshots; no run warnings were reported.

| Theme     | Performance | Accessibility | Best practices | SEO | FCP   | LCP   | TBT | CLS   |
| --------- | ----------- | ------------- | -------------- | --- | ----- | ----- | --- | ----- |
| obsidian  | 100         | 100           | 100            | 100 | 0.61s | 0.61s | 0ms | 0.000 |
| porcelain | 100         | 100           | 100            | 100 | 0.65s | 0.74s | 0ms | 0.000 |
| midnight  | 100         | 100           | 100            | 100 | 0.65s | 0.73s | 0ms | 0.000 |
| emerald   | 100         | 100           | 100            | 100 | 0.65s | 0.73s | 0ms | 0.000 |
| editorial | 100         | 100           | 100            | 100 | 0.91s | 1.06s | 0ms | 0.000 |

## Reproduction

```sh
npm run lint
npx tsc --noEmit
npm test
npm run build -- --webpack
npm run start -- --hostname 127.0.0.1
```

In a separate terminal, install optional audit tools outside the application (no runtime dependencies added):

```sh
npm install --prefix /private/tmp/portfolio-ui-check --no-save @playwright/test@1.58.2 @axe-core/playwright@4.11.1 lighthouse@12.8.2
NODE_PATH=/private/tmp/portfolio-ui-check/node_modules npm run test:themes
NODE_PATH=/private/tmp/portfolio-ui-check/node_modules node scripts/theme-interactions.cjs
NODE_PATH=/private/tmp/portfolio-ui-check/node_modules node scripts/lighthouse-themes.cjs
```

Chromium must be installed for Playwright; use the installed tool package's Playwright CLI to run `install chromium` if absent. The audit URL defaults to `http://127.0.0.1:3000`; the main matrix and Lighthouse runners accept `AUDIT_URL`.

## Evidence and scope limits

Before screenshots: six routes at desktop/mobile plus homepage at the other three requested widths (15 PNGs). After: all routes at desktop/mobile plus homepage at the other widths in each theme (75 PNGs). Studio reference captures and five composition review sheets are also included. They are audit material, not served website assets.

Automated coverage is Chromium only; no physical iOS/Android, Safari, Firefox, assistive-technology user study, manual screen-reader session, or deployed field data was available. Axe and keyboard checks support accessibility but do not constitute full WCAG certification. Lighthouse measures the homepage, not every long project/research route. No backend contact form, admin, charts, modals, blog or separate patent-detail route existed; those flows are not claimed as tested. External project destinations and certificate publication status are not validated by HTTP status alone. The NeuroVault live destination mismatch is recorded in ART_DIRECTION.md.

## Original appearance option

The owner subsequently requested the earlier appearance as a sixth option. `original` restores the previous navy (#06111D), cyan (#22D3EE / #67E8F9), Arial typography, rounded buttons, colour portrait and softly tinted surfaces within the shared current layout. Obsidian remains the default. The five-theme audit above describes the initial delivery; subsequent verification is recorded separately.

Follow-up verification for Original: production build, lint, TypeScript and all four unit tests pass. The added theme passed 30 layouts (six routes at all five widths), 12 axe scans, and checks for six selector options, End/arrow wrapping, selection, reload persistence and navigation persistence. No overflow or page errors were observed. Evidence: `artifacts/theme-audit/original-results.json`, `original-unit-tests.txt`, and `after/original-*.png`. The earlier five-theme Lighthouse results were not rerun or extrapolated to Original.

## Complete original restoration follow-up

The appearance-only Original audit is superseded by the restored historical components. The recovered source is commit `95b39d6`; all six historical pages and their active effects are available through the same Original option. The production build, lint, type checking and four unit tests passed. Browser evidence is in `restored-original-results.json`; screenshots are prefixed `restored-original-`. The restoration check covers 30 layouts, 12 axe scans, cursor/scroll-effect presence, removal of original markup/effects in all five modern themes, reload persistence, and unique/working section anchors. The former Lighthouse scores describe the earlier five-theme build and are not reasserted for this restored-content build.

## Default preference update

Original is now the server, prepaint and selector default for visitors without a valid saved preference. Explicit saved themes remain respected. Missing, invalid and legacy System preferences fall back to Original; explicit legacy Dark still maps to Obsidian. Earlier audit results above describe their respective historical builds.

Default-theme verification: lint, type checking and four unit tests pass; a focused Chromium check verified every palette and the Original fallback. The root fallback is restricted to documents without `data-theme` so it cannot override an explicit palette. Production build was rerun after this correction.
