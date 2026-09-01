"use client";

import * as React from "react";
import { motion } from "motion/react";

import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion-presets";

const REASONS = [
  {
    number: "01",
    title: "Use a strong starting point",
    description:
      "Built on familiar shadcn/ui conventions, buttons, form controls, overlays, tables, and charts arrive styled, accessible, and ready to use.",
    note: "Add only what you need. Customize when you are ready.",
  },
  {
    number: "02",
    title: "Set your visual language",
    description:
      "Change shared colors, type, corners, and surface tokens once. Every component follows the same visual rules without being restyled one by one.",
    note: "Your theme, across the whole foundation.",
  },
  {
    number: "03",
    title: "Tune the motion once",
    description:
      "Press, hover, reveal, and reduced-motion behavior use a small set of shared presets. Adjust a spring or tween once instead of tuning every interaction by hand.",
    note: "One motion language across your product.",
  },
  {
    number: "04",
    title: "Keep the source",
    description:
      "The component lives in your repository. Change its markup, styling, and behavior without waiting for a package API to expose the option you need.",
    note: "No visual decision is locked away.",
  },
] as const;

export function BentoFeatures() {
  return (
    <section id="why-kineto" className="py-24 sm:py-32">
      <div className="container grid gap-14 lg:grid-cols-12 lg:gap-20">
        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="lg:col-span-5"
        >
          <motion.p variants={fadeUp} className="text-sm font-medium text-brand">
            Your foundation
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-display mt-5 text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.035em] sm:text-5xl"
          >
            Start with good decisions. Change the ones that matter.
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-lg text-pretty text-lg leading-8 text-muted-foreground"
          >
            Kineto handles the shared UI foundation: accessible behavior, useful states,
            theme tokens, and consistent motion. You get components that work together,
            then adapt the system as your product takes shape.
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="border-y border-border lg:col-span-7"
        >
          {REASONS.map((reason) => (
            <motion.article
              key={reason.number}
              variants={fadeUp}
              className="grid gap-4 border-b border-border py-8 last:border-b-0 sm:grid-cols-[3rem_1fr] sm:gap-6"
            >
              <span className="font-mono text-xs text-brand">{reason.number}</span>
              <div>
                <h3 className="text-lg font-semibold text-foreground">{reason.title}</h3>
                <p className="mt-3 max-w-2xl text-pretty leading-7 text-muted-foreground">
                  {reason.description}
                </p>
                <p className="mt-4 text-sm font-medium text-foreground">{reason.note}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
