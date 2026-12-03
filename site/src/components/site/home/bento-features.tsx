"use client";

import { motion } from "motion/react";

import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion-presets";

const FEATURES = [
  {
    title: "Reuse the same motion",
    description:
      "Use the springs and press feedback from Kineto in your own components. Set MotionConfig to respect the user’s reduced-motion preference.",
    example: 'import { interaction, spring } from "kineto/motion-presets";',
  },
  {
    title: "Set your theme in CSS",
    description:
      "Override colors and radii after importing the theme. Use the matching JavaScript tokens for inline styles and charts, so they follow the same light and dark values.",
    example: 'import { tokens } from "kineto/tokens";',
  },
  {
    title: "Compose screens from components",
    description:
      "Start with variants and props. Use className for local layout and a wrapper when you repeat the same pattern across screens.",
    example: '<Button variant="brand">Save changes</Button>',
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
          <motion.h2
            variants={fadeUp}
            className="font-display text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.035em] sm:text-5xl"
          >
            Build with Kineto
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-lg text-pretty text-lg leading-8 text-muted-foreground"
          >
            Start with a button. The same theme and motion primitives carry through to
            forms, overlays, and onboarding.
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="border-y border-border lg:col-span-7"
        >
          {FEATURES.map((feature) => (
            <motion.article
              key={feature.title}
              variants={fadeUp}
              className="border-b border-border py-8 last:border-b-0"
            >
              <h3 className="text-lg font-semibold text-foreground">{feature.title}</h3>
              <p className="mt-3 max-w-2xl text-pretty leading-7 text-muted-foreground">
                {feature.description}
              </p>
              <code className="mt-4 block break-words font-mono text-sm text-foreground">
                {feature.example}
              </code>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
