import type { Transition, Variants, Target } from "motion/react";

/* -------------------------------------------------------------------------------------------------
 * Transition tokens
 * The named physics every component references. Tune these in one place and the whole
 * library re-tunes. Prefer springs for anything interactive; reserve tweens for orchestrated
 * entrances where you want a precise, repeatable curve.
 * ----------------------------------------------------------------------------------------------- */

export const spring = {
  /** Quick, decisive — buttons, indicators, dropdowns. */
  snappy: { type: "spring", stiffness: 420, damping: 32, mass: 0.8 },
  /** Calm and weighty — dialogs, cards, larger surfaces. */
  soft: { type: "spring", stiffness: 180, damping: 26 },
  /** Playful overshoot — badges, toggles, delight moments. Use sparingly. */
  bouncy: { type: "spring", stiffness: 480, damping: 18, mass: 0.9 },
} satisfies Record<string, Transition>;

export const tween = {
  /** The signature easing — an expressive ease-out for orchestrated reveals. */
  smooth: { type: "tween", duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  /** Faster variant for small elements. */
  quick: { type: "tween", duration: 0.28, ease: [0.22, 1, 0.36, 1] },
  /** Longer, settled curve for drawing charts, count-ups, and progress fills. */
  draw: { type: "tween", duration: 1.1, ease: [0.16, 1, 0.3, 1] },
} satisfies Record<string, Transition>;

/* -------------------------------------------------------------------------------------------------
 * Reveal variants
 * Named hidden→visible pairs. Pair with `initial="hidden"` + `animate="visible"`, or with
 * `whileInView="visible"` for scroll-triggered sections (see `viewportOnce`).
 * ----------------------------------------------------------------------------------------------- */

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: tween.smooth },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: tween.smooth },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1, transition: spring.soft },
};

export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -28 },
  visible: { opacity: 1, x: 0, transition: tween.smooth },
};

export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 28 },
  visible: { opacity: 1, x: 0, transition: tween.smooth },
};

export const blurIn: Variants = {
  hidden: { opacity: 0, filter: "blur(12px)" },
  visible: { opacity: 1, filter: "blur(0px)", transition: tween.smooth },
};

/* -------------------------------------------------------------------------------------------------
 * Stagger helpers
 * Wrap a list/grid in a container using `staggerContainer()` and give each child `staggerItem`
 * (or any reveal variant). One wrapper orchestrates the whole sequence.
 * ----------------------------------------------------------------------------------------------- */

export const staggerContainer = (stagger = 0.08, delay = 0): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: stagger, delayChildren: delay },
  },
});

/** The default child for a stagger container. Aliased to `fadeUp` so sequences feel cohesive. */
export const staggerItem: Variants = fadeUp;

/* -------------------------------------------------------------------------------------------------
 * Interaction presets
 * Standardized tap/hover targets. Note: controls (buttons, selects, anything that can act as a
 * trigger/anchor) should NOT shift on hover — moving a trigger while its popover/tooltip animates
 * in reads as two competing motions. Use color + press feedback there instead. A very subtle
 * scale-up is reserved for non-anchored content surfaces (cards/tiles) via `cardHover`.
 * Spread into `whileHover` / `whileTap`.
 * ----------------------------------------------------------------------------------------------- */

export const interaction = {
  /** Press feedback for buttons and clickable chips. */
  tap: { scale: 0.97 } satisfies Target,
  /** Very subtle scale-up for non-anchored content surfaces (cards/tiles) — never for triggers.
   *  A gentle swell reads calmer than a positional lift and doesn't nudge neighbouring content. */
  cardHover: { scale: 1.02 } satisfies Target,
} as const;

/* -------------------------------------------------------------------------------------------------
 * Viewport config
 * The shared `whileInView` viewport so every scroll reveal triggers at the same threshold,
 * exactly once.
 * ----------------------------------------------------------------------------------------------- */

export const viewportOnce = { once: true, margin: "-15%" } as const;
