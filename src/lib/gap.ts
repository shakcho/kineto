/* -------------------------------------------------------------------------------------------------
 * kineto — the one spacing scale
 *
 * Every layout primitive (Stack, Flex, Grid) takes its `gap` from this single token set, and Spacer
 * sizes from the same steps. Codifying the scale here is the whole point: people compose with
 * `gap="md"` instead of hand-writing one-off `mt-[14px]` margins, so spacing stays consistent.
 *
 * Steps map onto Tailwind's 4px base: xs=4 · sm=8 · md=16 · lg=24 · xl=32 · 2xl=48. The class
 * strings are written out in full (not interpolated) so Tailwind's scanner can see them.
 * ----------------------------------------------------------------------------------------------- */

export type Gap = "none" | "xs" | "sm" | "md" | "lg" | "xl" | "2xl";

/** `gap-*` utility per step — shared by Stack / Flex / Grid. */
export const gapClass: Record<Gap, string> = {
  none: "gap-0",
  xs: "gap-1",
  sm: "gap-2",
  md: "gap-4",
  lg: "gap-6",
  xl: "gap-8",
  "2xl": "gap-12",
};

/** Horizontal Spacer size (`w-*`) per step. */
export const spacerXClass: Record<Gap, string> = {
  none: "w-0",
  xs: "w-1",
  sm: "w-2",
  md: "w-4",
  lg: "w-6",
  xl: "w-8",
  "2xl": "w-12",
};

/** Vertical Spacer size (`h-*`) per step. */
export const spacerYClass: Record<Gap, string> = {
  none: "h-0",
  xs: "h-1",
  sm: "h-2",
  md: "h-4",
  lg: "h-6",
  xl: "h-8",
  "2xl": "h-12",
};
