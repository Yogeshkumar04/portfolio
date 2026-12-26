import type { ReactNode } from "react";
import ModernBranch from "./ModernBranch";
import OriginalBranch from "./OriginalBranch";
export default function ThemeContent({
  original,
  children,
}: {
  original: ReactNode;
  children: ReactNode;
}) {
  return (
    <>
      <ModernBranch>{children}</ModernBranch>
      <OriginalBranch>{original}</OriginalBranch>
    </>
  );
}
