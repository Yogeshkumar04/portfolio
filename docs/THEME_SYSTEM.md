# Theme system

`src/lib/themes.ts` is the allowlisted registry: Obsidian, Porcelain, Midnight, Emerald, Editorial, and the subsequently requested Original. It generates palette CSS and the trusted static prepaint bootstrap. Obsidian is the server default. No operating-system selector exists.

The root document contains all five token sets and a synchronous head script. The script reads `portfolio-theme`, falls back to the legacy `theme` key, normalizes it, and applies `data-theme` and the `dark` class before page content paints. Font classes are preserved with `classList.toggle`. The root's intentional attribute change uses React's `suppressHydrationWarning`; the client snapshot uses `useSyncExternalStore` with a stable Obsidian server snapshot. No user-controlled text is injected into scripts or styles.

Legacy mappings: `dark` and `system` → Obsidian; `light` → Porcelain; `navy` → Midnight; `forest` → Emerald; `paper` → Editorial. Quoted JSON strings and uppercase IDs normalize. Unknown values default to Obsidian. If storage access fails, server default remains usable; selection still applies to the document without persistence. Other tabs react to the storage event. Theme transitions are enabled only after client mount and disabled by reduced-motion preference.

One `ThemeSelector` in the main navigation serves desktop and mobile. It uses `menu`/`menuitemradio`, selected-state checks, colour previews and a named palette button. Opening focuses the selected item. Arrow keys wrap; Home/End jump; Enter/Space activate; Escape restores trigger focus; pointer-outside dismisses; focus leaving the menu dismisses without a focus trap. Mobile navigation is independent.

Semantic tokens cover background/foreground, surface/elevated, primary pair, secondary, accent pair, muted, border, input border, focus, inputs, cards, popovers, navigation, success/warning/error/information, chart series, code keywords/strings/comments, shadows, font families/weights, radii, selection and section spacing. Tailwind's `dark` variant matches `.dark` for all three dark themes. Decorative dividers use the supplied subtle border; essential control and diagram boundaries use the stronger input-border token. No chart or syntax component was present to visually validate unused series/syntax tokens.

Theme additions require coordinated registry, migration, contrast, keyboard, responsive and screenshot updates. This delivery intentionally exposes the original five choices plus the owner-requested Original appearance.

## Original appearance option

The owner subsequently requested the earlier appearance as a sixth option. `original` restores the previous navy (#06111D), cyan (#22D3EE / #67E8F9), Arial typography, rounded buttons, colour portrait and softly tinted surfaces within the shared current layout. Obsidian remains the default. The five-theme audit above describes the initial delivery; subsequent verification is recorded separately.

## Full original presentation restoration

The owner clarified that Original must restore the complete former website, not recolour the editorial layouts. The earlier appearance-only implementation is superseded. The original six pages, home sections, UI helpers, footer, cursor glow and scroll progress were recovered from Git commit `95b39d6` into `src/components/original/`. They continue to use the shared verified data files. Page animations are the original Motion implementations; the unused historical HeroAmbient component was not part of that commit's rendered hero and is not added as an invented effect.

`ThemeContent` composes modern and original server content. Client branches retain only the active presentation after hydration. CSS hides the inactive branch before hydration, preserving the correct initial presentation. Modern styles use a CSS scope boundary at `.original-layout`; the archived stylesheet is explicitly scoped to Original. This prevents modern display typography, paragraph resets, layout grids and portrait sizing from altering the historical Tailwind markup. Only the active presentation retains section IDs after hydration, and Original restores direct fragment navigation on mount.

Original's effects load conditionally and unmount when switching to any of the other five themes. Navigation retains one shared appearance selector and adopts the original width/type/active-link treatment in Original. The palette control is the intentional addition to the former navigation.

## Default preference update

Original is now the server, prepaint and selector default for visitors without a valid saved preference. Explicit saved themes remain respected. Missing, invalid and legacy System preferences fall back to Original; explicit legacy Dark still maps to Obsidian. Earlier audit results above describe their respective historical builds.
