"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Palette, Check } from "lucide-react";
import {
  themes,
  normalizeTheme,
  DEFAULT_THEME,
  type ThemeId,
} from "@/lib/themes";
function apply(id: ThemeId) {
  const root = document.documentElement;
  root.dataset.theme = id;
  root.classList.toggle("dark", themes.find((t) => t.id === id)!.dark);
  window.dispatchEvent(new Event("portfolio-theme-change"));
}
function subscribe(cb: () => void) {
  const storage = (e: StorageEvent) => {
    if (e.key === "portfolio-theme") apply(normalizeTheme(e.newValue));
  };
  window.addEventListener("portfolio-theme-change", cb);
  window.addEventListener("storage", storage);
  return () => {
    window.removeEventListener("portfolio-theme-change", cb);
    window.removeEventListener("storage", storage);
  };
}
export default function ThemeSelector() {
  const theme = useSyncExternalStore(
    subscribe,
    () => normalizeTheme(document.documentElement.dataset.theme),
    () => DEFAULT_THEME,
  );
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const options = useRef<(HTMLButtonElement | null)[]>([]);
  useEffect(() => {
    document.documentElement.classList.add("theme-ready");
  }, []);
  useEffect(() => {
    if (!open) return;
    options.current[themes.findIndex((t) => t.id === theme)]?.focus();
    const outside = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open, theme]);
  function choose(id: ThemeId) {
    apply(id);
    try {
      localStorage.setItem("portfolio-theme", id);
    } catch {}
    setOpen(false);
    trigger.current?.focus();
  }
  return (
    <div
      ref={wrap}
      className="theme-selector"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={trigger}
        className="icon-button"
        aria-label="Choose theme"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls="theme-menu"
        onClick={() => setOpen(!open)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            setOpen(true);
          }
        }}
      >
        <Palette size={19} aria-hidden="true" />
      </button>
      {open && (
        <div
          id="theme-menu"
          className="theme-menu"
          role="menu"
          aria-label="Appearance"
          onKeyDown={(e) => {
            const index = options.current.indexOf(
              document.activeElement as HTMLButtonElement,
            );
            let next = index;
            if (e.key === "Escape") {
              e.preventDefault();
              e.stopPropagation();
              setOpen(false);
              trigger.current?.focus();
              return;
            }
            if (e.key === "ArrowDown") next = (index + 1) % themes.length;
            else if (e.key === "ArrowUp")
              next = (index + themes.length - 1) % themes.length;
            else if (e.key === "Home") next = 0;
            else if (e.key === "End") next = themes.length - 1;
            else return;
            e.preventDefault();
            options.current[next]?.focus();
          }}
        >
          {themes.map((t, i) => (
            <button
              key={t.id}
              ref={(el) => {
                options.current[i] = el;
              }}
              role="menuitemradio"
              aria-checked={theme === t.id}
              tabIndex={-1}
              onClick={() => choose(t.id)}
            >
              <span className="swatches" aria-hidden="true">
                {[t.colors[0], t.colors[3], t.colors[6]].map((c) => (
                  <i key={c} style={{ backgroundColor: c }} />
                ))}
              </span>
              <span>{t.name}</span>
              {theme === t.id && <Check size={16} aria-hidden="true" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
