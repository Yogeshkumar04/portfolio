"use client";
import type { ReactNode } from "react";
import { useOriginal } from "./OriginalBranch";
export default function ModernBranch({ children }: { children: ReactNode }) {
  const original = useOriginal(false);
  return original ? null : <div className="modern-layout">{children}</div>;
}
