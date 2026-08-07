"use client";

import * as React from "react";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import { motion } from "motion/react";

import { cn } from "@/lib/cn";
import { spring } from "@/lib/motion-presets";

/* Provider is embedded so a Tooltip is drop-in with no app-level wiring required. */
const Tooltip = ({
  delayDuration = 200,
  children,
  ...props
}: TooltipPrimitive.TooltipProps & { delayDuration?: number }) => (
  <TooltipPrimitive.Provider delayDuration={delayDuration}>
    <TooltipPrimitive.Root {...props}>{children}</TooltipPrimitive.Root>
  </TooltipPrimitive.Provider>
);
Tooltip.displayName = "Tooltip";

const TooltipTrigger = TooltipPrimitive.Trigger;

const TooltipContent = React.forwardRef<
  React.ElementRef<typeof TooltipPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Content>
>(({ className, sideOffset = 6, children, ...props }, ref) => (
  <TooltipPrimitive.Portal>
    {/* Content handles popper positioning; the inner motion.div animates from the
        Radix-provided transform origin so it grows out of the trigger. */}
    <TooltipPrimitive.Content
      ref={ref}
      sideOffset={sideOffset}
      className="z-50"
      {...props}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={spring.snappy}
        style={{ transformOrigin: "var(--radix-tooltip-content-transform-origin)" }}
        className={cn(
          "max-w-xs rounded-md bg-foreground px-2.5 py-1.5 text-xs font-medium text-background shadow-lift",
          className
        )}
      >
        {children}
      </motion.div>
      <TooltipPrimitive.Arrow className="fill-foreground" />
    </TooltipPrimitive.Content>
  </TooltipPrimitive.Portal>
));
TooltipContent.displayName = "TooltipContent";

export { Tooltip, TooltipTrigger, TooltipContent };
