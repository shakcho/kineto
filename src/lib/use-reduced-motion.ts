"use client";

import { useReducedMotion as useMotionReducedMotion } from "motion/react";

/**
 * `prefers-reduced-motion`-aware boolean.
 *
 * Motion's `<MotionConfig reducedMotion="user">` already neutralizes transform/layout in
 * declarative reveals, but explicit, imperative loops (e.g. the testimonial marquee) and
 * conditional choreography need to branch in code. Use this hook for those cases:
 *
 *   const reduced = useReducedMotion();
 *   <motion.div animate={reduced ? undefined : { x: ["0%", "-50%"] }} />
 *
 * Returns `false` during SSR / before hydration so the server and first client render match.
 */
export function useReducedMotion(): boolean {
  return useMotionReducedMotion() ?? false;
}
