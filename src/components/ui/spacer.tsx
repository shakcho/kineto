import * as React from "react";

import { cn } from "@/lib/cn";
import { spacerXClass, spacerYClass, type Gap } from "@/lib/gap";

export interface SpacerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Fixed size from the shared gap scale (ignored when `grow`). */
  size?: Gap;
  /** Which axis the space occupies. */
  axis?: "vertical" | "horizontal";
  /** Grow to fill available space in a flex parent (a push-apart spacer) instead of a fixed size. */
  grow?: boolean;
}

/**
 * Explicit, intentional whitespace using the shared scale — instead of a stray `mt-*` on the next
 * element. Fixed by default (`size`), or set `grow` to absorb free space in a flex row/column
 * (e.g. push a trailing action to the end of a toolbar).
 */
const Spacer = React.forwardRef<HTMLDivElement, SpacerProps>(
  ({ className, size = "md", axis = "vertical", grow = false, ...props }, ref) => (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn(
        "shrink-0",
        grow
          ? "flex-1 self-stretch"
          : axis === "horizontal"
            ? spacerXClass[size]
            : spacerYClass[size],
        className
      )}
      {...props}
    />
  )
);
Spacer.displayName = "Spacer";

export { Spacer };
