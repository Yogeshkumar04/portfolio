"use client";
import { MotionConfig } from "motion/react";
import CursorGlow from "./ui/CursorGlow";
import ScrollProgress from "./ui/ScrollProgress";
export default function Effects() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="original-layout" data-original-effects>
        <CursorGlow />
        <ScrollProgress />
      </div>
    </MotionConfig>
  );
}
