"use client";

import * as React from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion-presets";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";

export function ShowcaseSection() {
  return (
    <section className="border-y border-border bg-muted/25 py-24 sm:py-28">
      <div className="container">
        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid gap-8 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-7">
            <motion.p variants={fadeUp} className="text-sm font-medium text-brand">
              Use it now. Shape it later.
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="font-display mt-5 max-w-2xl text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.035em] sm:text-5xl"
            >
              Good defaults, without a fixed look.
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-2xl text-pretty text-lg leading-8 text-muted-foreground"
            >
              Add one control or use Kineto as the base layer for a product. Every component
              works on its own, while shared tokens and motion presets keep the whole set
              coherent as you adapt it.
            </motion.p>
          </div>

          <motion.div variants={fadeUp} className="lg:col-span-5 lg:text-right">
            <Button asChild size="lg" variant="outline">
              <a href="/docs">
                Browse all components
                <ArrowRight />
              </a>
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.5 }}
          className="mt-12 overflow-hidden rounded-xl border border-border bg-background shadow-soft"
        >
          <ComponentRow name="Button" href="/docs/button">
            <Button size="sm" variant="brand">Save changes</Button>
            <Button size="sm" variant="outline">Preview</Button>
            <Button size="sm" variant="ghost">Cancel</Button>
          </ComponentRow>

          <ComponentRow name="Input" href="/docs/input">
            <div className="w-full max-w-sm">
              <label htmlFor="homepage-email" className="mb-2 block text-sm font-medium">
                Work email
              </label>
              <Input id="homepage-email" type="email" placeholder="you@company.com" />
            </div>
          </ComponentRow>

          <ComponentRow name="Badge" href="/docs/badge">
            <Badge variant="success" dot>Active</Badge>
            <Badge variant="warning" dot>Pending</Badge>
            <Badge variant="outline">Draft</Badge>
          </ComponentRow>

          <ComponentRow name="Switch" href="/docs/switch">
            <div className="flex w-full max-w-md items-center justify-between gap-6">
              <div>
                <p className="text-sm font-medium">Weekly summary</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Get one email every Friday.
                </p>
              </div>
              <Switch defaultChecked aria-label="Weekly summary" />
            </div>
          </ComponentRow>

          <ComponentRow name="Progress" href="/docs/progress" last>
            <div className="w-full max-w-md">
              <div className="mb-2 flex justify-between text-xs text-muted-foreground">
                <span>Profile setup</span>
                <span className="tabular-nums">68%</span>
              </div>
              <Progress value={68} indicatorClassName="bg-brand" />
            </div>
          </ComponentRow>
        </motion.div>
      </div>
    </section>
  );
}

function ComponentRow({
  name,
  href,
  children,
  last = false,
}: {
  name: string;
  href: string;
  children: React.ReactNode;
  last?: boolean;
}) {
  return (
    <div
      className={`grid md:grid-cols-[12rem_minmax(0,1fr)] ${last ? "" : "border-b border-border"}`}
    >
      <div className="flex items-center justify-between border-b border-border bg-muted/30 px-5 py-4 md:border-b-0 md:border-r">
        <a href={href} className="text-sm font-medium hover:text-brand">
          {name}
        </a>
        <span aria-hidden className="font-mono text-[10px] text-muted-foreground">.tsx</span>
      </div>
      <div className="flex min-h-24 flex-wrap items-center gap-3 px-5 py-6 sm:px-7">
        {children}
      </div>
    </div>
  );
}
