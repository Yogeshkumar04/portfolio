"use client";
import { useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";
function subscribe(cb: () => void) {
  window.addEventListener("portfolio-theme-change", cb);
  return () => window.removeEventListener("portfolio-theme-change", cb);
}
export function useOriginal(serverValue = true) {
  return useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset.theme === "original",
    () => serverValue,
  );
}
export default function OriginalBranch({ children }: { children: ReactNode }) {
  const active = useOriginal();
  const container = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!active || !window.location.hash) return;
    const frame = requestAnimationFrame(() => {
      try {
        const target = document.getElementById(
          decodeURIComponent(window.location.hash.slice(1)),
        );
        if (target && container.current?.contains(target))
          target.scrollIntoView();
      } catch {
        /* Ignore malformed fragment identifiers. */
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [active]);
  return active ? (
    <div ref={container} className="original-layout">
      {children}
    </div>
  ) : null;
}
