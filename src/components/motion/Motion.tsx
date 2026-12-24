"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/** Applies the visitor's reduced-motion setting to every Framer Motion animation. */
export function Motion({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
