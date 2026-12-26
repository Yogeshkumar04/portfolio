"use client";
import dynamic from "next/dynamic";
import { useOriginal } from "./OriginalBranch";
const Effects = dynamic(() => import("@/components/original/Effects"), {
  ssr: false,
});
export default function OriginalEffects() {
  return useOriginal() ? <Effects /> : null;
}
