export const themes = [
  {
    id: "obsidian",
    name: "Obsidian",
    dark: true,
    colors: [
      "#101010",
      "#191919",
      "#222222",
      "#F2F2EF",
      "#F2F2EF",
      "#101010",
      "#B7B7B0",
      "#A0A09A",
      "#303030",
    ],
  },
  {
    id: "porcelain",
    name: "Porcelain",
    dark: false,
    colors: [
      "#F7F7F5",
      "#FFFFFF",
      "#EEEFEB",
      "#1B1C1A",
      "#1B1C1A",
      "#FFFFFF",
      "#2455C3",
      "#62645F",
      "#DADCD6",
    ],
  },
  {
    id: "midnight",
    name: "Midnight",
    dark: true,
    colors: [
      "#0B1120",
      "#121B2C",
      "#1B2639",
      "#E8EDF5",
      "#A8B9ED",
      "#0B1120",
      "#8CB9D6",
      "#9AA8BC",
      "#2A3548",
    ],
  },
  {
    id: "emerald",
    name: "Emerald",
    dark: true,
    colors: [
      "#101A16",
      "#17251F",
      "#20332A",
      "#E7EEE8",
      "#9DC9AD",
      "#101A16",
      "#B5D6BF",
      "#A2B4A8",
      "#34483C",
    ],
  },
  {
    id: "editorial",
    name: "Editorial",
    dark: false,
    colors: [
      "#F3F0E8",
      "#FAF8F2",
      "#EAE5D9",
      "#282720",
      "#282720",
      "#FAF8F2",
      "#86533D",
      "#686459",
      "#D5CFC1",
    ],
  },
  {
    id: "original",
    name: "Original",
    dark: true,
    colors: [
      "#06111D",
      "#0B1C2B",
      "#12283A",
      "#EAF2FF",
      "#22D3EE",
      "#06111D",
      "#67E8F9",
      "#A6B6CA",
      "#284052",
    ],
  },
] as const;
export type ThemeId = (typeof themes)[number]["id"];
export const DEFAULT_THEME: ThemeId = "original";
export function normalizeTheme(value: unknown): ThemeId {
  if (typeof value !== "string") return DEFAULT_THEME;
  const key = value.replace(/^"|"$/g, "").toLowerCase();
  const legacy: Record<string, ThemeId> = {
    dark: "obsidian",
    light: "porcelain",
    system: DEFAULT_THEME,
    navy: "midnight",
    forest: "emerald",
    paper: "editorial",
  };
  return themes.find((t) => t.id === key)?.id ?? legacy[key] ?? DEFAULT_THEME;
}
const keys = [
  "background",
  "surface",
  "elevated",
  "foreground",
  "primary",
  "primary-foreground",
  "accent",
  "muted",
  "border",
];
export const themeCSS = themes
  .map(
    (t) =>
      `${t.id === DEFAULT_THEME ? ":root:not([data-theme])," : ""}[data-theme="${t.id}"]{${keys.map((k, i) => `--${k}:${t.colors[i]}`).join(";")};color-scheme:${t.dark ? "dark" : "light"};--input-border:${t.dark ? "#82938B" : "#77786F"};--success:${t.dark ? "#B5D6BF" : "#285C3D"};--warning:${t.dark ? "#E3C58B" : "#76501C"};--error:${t.dark ? "#F3AAAA" : "#A02C2C"};--display-font:${t.id === "editorial" ? "var(--font-editorial)" : "var(--font-geist)"};--display-weight:${t.id === "editorial" ? 400 : t.id === "porcelain" ? 500 : 600};--radius:${t.id === "original" ? "16px" : t.id === "porcelain" ? "6px" : t.id === "midnight" ? "4px" : "1px"};--section-space:${t.id === "porcelain" ? "112px" : t.id === "editorial" ? "100px" : "88px"}}`,
  )
  .join("\n");
export const themeBootstrap = `(()=>{try{const themes=${JSON.stringify(themes.map((t) => ({ id: t.id, dark: t.dark })))};const legacy={dark:'obsidian',light:'porcelain',system:'original',navy:'midnight',forest:'emerald',paper:'editorial'};let v=localStorage.getItem('portfolio-theme')||localStorage.getItem('theme')||'${DEFAULT_THEME}';v=v.replace(/^"|"$/g,'').toLowerCase();const t=themes.find(t=>t.id===v)||themes.find(t=>t.id===legacy[v])||themes.find(t=>t.id==='${DEFAULT_THEME}');document.documentElement.dataset.theme=t.id;document.documentElement.classList.toggle('dark',t.dark);localStorage.setItem('portfolio-theme',t.id)}catch{}})()`;
