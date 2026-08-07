"use client";

import * as React from "react";
import { motion } from "motion/react";

import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import { Switch } from "@/components/ui/switch";

const example = `import { Button } from "@/components/ui/button"

export function SaveButton() {
  return <Button variant="brand">Save changes</Button>
}`;

export function HeroPanel({ className }: { className?: string }) {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-border bg-card shadow-lift ${className ?? ""}`}
    >
      <div className="flex items-center border-b border-border bg-muted/35">
        <div className="border-r border-border bg-card px-4 py-3 font-mono text-xs text-foreground">
          save-button.tsx
        </div>
        <span className="ml-auto px-4 font-mono text-[11px] text-muted-foreground">
          your codebase
        </span>
      </div>

      <div className="grid md:grid-cols-[1.05fr_0.95fr]">
        <div className="relative min-w-0 border-b border-border p-5 md:border-b-0 md:border-r sm:p-6">
          <div className="absolute right-3 top-3">
            <CopyButton value={example} />
          </div>
          <pre className="overflow-x-auto font-mono text-[12px] leading-7 text-muted-foreground [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <code>
              <span className="text-brand">import</span>
              {` { Button } `}
              <span className="text-brand">from</span>
              {` "@/components/ui/button"\n\n`}
              <span className="text-brand">export function</span>
              {` SaveButton() {\n  `}
              <span className="text-brand">return</span>
              {` (`}
              <span className="text-foreground">&lt;Button variant=&quot;brand&quot;&gt;</span>
              {`\n    Save changes\n  `}
              <span className="text-foreground">&lt;/Button&gt;</span>
              {`)\n}`}
            </code>
          </pre>
        </div>

        <div className="bg-background/55 p-5 sm:p-6">
          <p className="text-xs font-medium text-muted-foreground">Live component</p>
          <motion.div
            whileHover={{ y: -2 }}
            transition={{ duration: 0.2 }}
            className="mt-4 rounded-lg border border-border bg-card p-5 shadow-soft"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-foreground">Email updates</p>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">
                  Send a summary every Friday.
                </p>
              </div>
              <Switch defaultChecked aria-label="Email updates" />
            </div>
            <div className="mt-5 border-t border-border pt-4">
              <Button size="sm" variant="brand">
                Save changes
              </Button>
            </div>
          </motion.div>

          <p className="mt-5 text-sm leading-6 text-muted-foreground">
            Accessible behavior, theme tokens, and motion presets are already connected.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-3 divide-x divide-border border-t border-border bg-muted/25 text-center text-[11px] font-medium text-muted-foreground sm:text-xs">
        <span className="px-2 py-3">Use the defaults</span>
        <span className="px-2 py-3">Apply your tokens</span>
        <span className="px-2 py-3">Tune the motion</span>
      </div>
    </div>
  );
}
