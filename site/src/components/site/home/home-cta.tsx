"use client";

import * as React from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion-presets";
import { Button } from "@/components/ui/button";

export function HomeCta() {
  return (
    <section className="py-24 sm:py-32">
      <motion.div
        variants={staggerContainer(0.09)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="container"
      >
        <div className="grid gap-10 border-l-2 border-brand pl-6 sm:pl-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <motion.p variants={fadeUp} className="text-sm font-medium text-brand">
              Start from a working foundation
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="font-display mt-5 max-w-3xl text-balance text-4xl font-semibold leading-[1.03] tracking-[-0.04em] sm:text-6xl"
            >
              Skip the blank canvas. Keep the control.
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-2xl text-pretty text-lg leading-8 text-muted-foreground"
            >
              Add one component with the shadcn CLI or install the full base as a package.
              Use the defaults, then tune the tokens, motion, and source as your system grows.
            </motion.p>
          </div>

          <motion.div variants={fadeUp} className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <Button asChild size="lg" variant="brand">
              <a href="/docs">
                Browse components
                <ArrowRight />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="/docs/button">Install a button</a>
            </Button>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
