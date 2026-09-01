import * as React from "react";

/**
 * The Kineto brand mark — a bespoke faceted gem drawn from scratch (not a stock/AI icon).
 * Strokes use `currentColor` so it inherits text color and themes with light/dark.
 */
export function KinetoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      {/* outline of the gem */}
      <path d="M5 9 L12 3 L19 9 L12 21 Z" />
      {/* girdle */}
      <path d="M5 9 H19" />
      {/* crown facets meeting the culet */}
      <path d="M12 3 L9.2 9 L12 21" />
      <path d="M12 3 L14.8 9 L12 21" />
    </svg>
  );
}
