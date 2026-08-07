"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";

import { cn } from "@/lib/cn";
import { spring } from "@/lib/motion-presets";
import { categories, entriesByCategory, registry } from "@/lib/registry";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

function DocsMobileNav() {
  const pathname = usePathname();
  const router = useRouter();
  const current = registry.find((e) => pathname === `/docs/${e.slug}`)?.slug;

  return (
    <div className="border-b border-border py-4 lg:hidden">
      <Select
        value={current}
        onValueChange={(value) => router.push(`/docs/${value}`)}
      >
        <SelectTrigger>
          <SelectValue placeholder="Jump to a component…" />
        </SelectTrigger>
        <SelectContent>
          {categories.map((category) => (
            <SelectGroup key={category}>
              <SelectLabel>{category}</SelectLabel>
              {entriesByCategory(category).map((entry) => (
                <SelectItem key={entry.slug} value={entry.slug}>
                  {entry.title}
                </SelectItem>
              ))}
            </SelectGroup>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

export function DocsSidebar() {
  const pathname = usePathname();
  const reduced = useReducedMotion();

  return (
    <>
      <DocsMobileNav />

      <aside className="hidden lg:block">
        <div className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto py-10 pr-3">
          <Link
            href="/docs"
            className={cn(
              "relative mb-6 block rounded-md px-3 py-1.5 text-sm transition-colors",
              pathname === "/docs"
                ? "font-medium text-primary"
                : "text-muted-foreground hover:bg-accent hover:text-foreground"
            )}
          >
            {pathname === "/docs" ? (
              <motion.span
                layoutId="docs-active"
                transition={reduced ? { duration: 0 } : spring.snappy}
                className="absolute inset-0 rounded-md bg-primary/10"
              />
            ) : null}
            <span className="relative z-10">Overview</span>
          </Link>

          <nav className="flex flex-col gap-6">
            {categories.map((category) => (
              <div key={category}>
                <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {category}
                </p>
                <ul className="flex flex-col gap-0.5">
                  {entriesByCategory(category).map((entry) => {
                    const href = `/docs/${entry.slug}`;
                    const active = pathname === href;
                    return (
                      <li key={entry.slug}>
                        <Link
                          href={href}
                          className={cn(
                            "relative block rounded-md px-3 py-1.5 text-sm transition-colors",
                            active
                              ? "font-medium text-primary"
                              : "text-muted-foreground hover:bg-accent hover:text-foreground"
                          )}
                        >
                          {active ? (
                            <motion.span
                              layoutId="docs-active"
                              transition={reduced ? { duration: 0 } : spring.snappy}
                              className="absolute inset-0 rounded-md bg-primary/10"
                            />
                          ) : null}
                          <span className="relative z-10">{entry.title}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      </aside>
    </>
  );
}
