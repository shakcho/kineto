"use client";

import * as React from "react";
import { motion } from "motion/react";
import { type LucideIcon } from "lucide-react";

import { cn } from "@/lib/cn";
import { fadeIn, fadeUp, staggerContainer, viewportOnce } from "@/lib/motion-presets";

export interface LogoCloudItem {
  name: string;
  icon?: LucideIcon;
}

export interface LogoCloudProps extends React.HTMLAttributes<HTMLElement> {
  title?: string;
  logos: LogoCloudItem[];
}

export const LogoCloud = React.forwardRef<HTMLElement, LogoCloudProps>(
  ({ className, title, logos, ...props }, ref) => (
    <section ref={ref} className={cn("py-12", className)} {...props}>
      <div className="container">
        <motion.div
          variants={staggerContainer(0.06)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex flex-col items-center gap-8"
        >
          {title ? (
            <motion.p
              variants={fadeIn}
              className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground"
            >
              {title}
            </motion.p>
          ) : null}
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
            {logos.map((logo, i) => {
              const Icon = logo.icon;
              return (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  className="flex items-center gap-2 text-muted-foreground/70 grayscale transition-[color,filter] duration-300 ease-out hover:text-foreground hover:grayscale-0"
                >
                  {Icon ? <Icon className="size-5" /> : null}
                  <span className="font-display text-lg font-semibold tracking-tight">
                    {logo.name}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
);
LogoCloud.displayName = "LogoCloud";
