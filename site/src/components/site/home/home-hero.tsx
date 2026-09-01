"use client";

import * as React from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

import { fadeUp, staggerContainer } from "@/lib/motion-presets";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import { HeroPanel } from "@/components/site/home/hero-panel";

export function HomeHero() {
  const [origin, setOrigin] = React.useState(
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? ""
  );

  React.useEffect(() => {
    if (!origin && typeof window !== "undefined") setOrigin(window.location.origin);
  }, [origin]);

  const installCmd = `npx shadcn@latest add ${origin || "https://kineto.dev"}/r/button.json`;

  return (
    <section className="relative overflow-hidden border-b border-border py-16 sm:py-24 lg:py-28">
      <div aria-hidden className="home-rule-grid absolute inset-0 -z-10 opacity-55" />

      <div className="container">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <motion.div
            variants={staggerContainer(0.09, 0.04)}
            initial="hidden"
            animate="visible"
            className="lg:col-span-6"
          >
            <motion.p
              variants={fadeUp}
              className="text-sm font-medium text-brand"
            >
              A foundation for your React design system
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="font-display mt-5 max-w-3xl text-balance text-[3.25rem] font-semibold leading-[0.98] tracking-[-0.045em] sm:text-6xl lg:text-[4.75rem]"
            >
              Your design system doesn’t need to start from zero.
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-7 max-w-xl text-pretty text-lg leading-8 text-muted-foreground"
            >
              Built on shadcn/ui, Kineto gives you accessible base components, editable
              theme tokens, and shared motion presets. Use the defaults as they are, or
              shape the source into a system that feels like your product.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <Button asChild size="lg" variant="brand">
                <a href="/docs">
                  Browse components
                  <ArrowRight />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="#why-kineto">See the foundation</a>
              </Button>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-7 flex max-w-xl items-center gap-2 border-l-2 border-brand bg-muted/45 py-2.5 pl-4 pr-2"
            >
              <span className="select-none font-mono text-xs text-muted-foreground">$</span>
              <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap py-1 font-mono text-xs text-foreground [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                npx shadcn@latest add …/r/button.json
              </code>
              <CopyButton value={installCmd} className="shrink-0" />
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="lg:col-span-6"
          >
            <HeroPanel />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
