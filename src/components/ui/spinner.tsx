"use client";

import * as React from "react";
import { motion } from "motion/react";

import { cn } from "@/lib/cn";

const sizeClasses = {
  sm: "size-4 border-2",
  md: "size-6 border-2",
  lg: "size-8 border-[3px]",
} as const;

export interface SpinnerProps extends React.HTMLAttributes<HTMLSpanElement> {
  size?: keyof typeof sizeClasses;
  label?: string;
}

/** Indeterminate loading spinner. Animated with Motion so it shares one engine. */
const Spinner = React.forwardRef<HTMLSpanElement, SpinnerProps>(
  ({ className, size = "md", label = "Loading", ...props }, ref) => (
    <span
      ref={ref}
      role="status"
      aria-label={label}
      className={cn("inline-flex text-brand", className)}
      {...props}
    >
      <motion.span
        className={cn(
          "block rounded-full border-current border-t-transparent",
          sizeClasses[size]
        )}
        animate={{ rotate: 360 }}
        transition={{ duration: 0.6, ease: "linear", repeat: Infinity }}
      />
    </span>
  )
);
Spinner.displayName = "Spinner";

export { Spinner };
