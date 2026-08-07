"use client";

import * as React from "react";
import { MotionConfig } from "motion/react";

/**
 * `reducedMotion="user"` is the single switch that makes every reveal in the library
 * honor the OS "reduce motion" setting — transforms and layout animations collapse to
 * instant, opacity-only changes. Imperative loops (the marquee) opt out separately via
 * `useReducedMotion()`.
 */
export function Providers({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
