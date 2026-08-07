import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/cn";
import { gapClass, type Gap } from "@/lib/gap";

const flexVariants = cva("flex min-w-0", {
  variants: {
    direction: {
      row: "flex-row",
      "row-reverse": "flex-row-reverse",
      col: "flex-col",
      "col-reverse": "flex-col-reverse",
    },
    align: {
      start: "items-start",
      center: "items-center",
      end: "items-end",
      stretch: "items-stretch",
      baseline: "items-baseline",
    },
    justify: {
      start: "justify-start",
      center: "justify-center",
      end: "justify-end",
      between: "justify-between",
      around: "justify-around",
      evenly: "justify-evenly",
    },
    wrap: {
      true: "flex-wrap",
      false: "flex-nowrap",
    },
    // `inline-flex` wins over the base `flex` via tailwind-merge (cn dedupes display utilities).
    inline: {
      true: "inline-flex",
      false: "",
    },
  },
  defaultVariants: {
    direction: "row",
    align: "stretch",
    justify: "start",
    wrap: false,
    inline: false,
  },
});

export interface FlexProps
  extends React.HTMLAttributes<HTMLDivElement>,
    Omit<VariantProps<typeof flexVariants>, "wrap" | "inline"> {
  /** Space between children, from the shared gap scale. */
  gap?: Gap;
  /** Allow children to wrap onto multiple lines. */
  wrap?: boolean;
  /** Render as `inline-flex` instead of `flex`. */
  inline?: boolean;
  /** Render as the child element instead of a `<div>`. */
  asChild?: boolean;
}

/**
 * The general flexbox wrapper — direction, alignment, justification, wrapping, and a `gap` from the
 * shared scale. Reach for `Stack` when you just want a vertical/horizontal run with consistent gaps;
 * use `Flex` when you need full control (e.g. `justify="between"` toolbars).
 */
const Flex = React.forwardRef<HTMLDivElement, FlexProps>(
  (
    { className, direction, align, justify, wrap, inline, gap = "none", asChild = false, ...props },
    ref
  ) => {
    const Comp = asChild ? Slot : "div";
    return (
      <Comp
        ref={ref}
        className={cn(
          flexVariants({ direction, align, justify, wrap, inline }),
          gapClass[gap],
          className
        )}
        {...props}
      />
    );
  }
);
Flex.displayName = "Flex";

export { Flex, flexVariants };
