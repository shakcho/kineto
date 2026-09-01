import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { categories, entriesByCategory } from "@/lib/registry";

export const metadata: Metadata = {
  title: "Components — Kineto",
  description: "Browse every primitive and block in the Kineto library.",
};

export default function DocsIndexPage() {
  return (
    <div>
      <div className="max-w-2xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-brand">
          Components
        </p>
        <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          Copy, paste, animate
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Every component is self-contained source you own. Open one to see a live
          preview, the props, and a one-click copy of the exact file that ships.
        </p>
      </div>

      <div className="mt-14 space-y-14">
        {categories.map((category) => (
          <section key={category}>
            <h2 className="mb-5 font-display text-2xl font-semibold tracking-tight">
              {category}
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {entriesByCategory(category).map((entry) => (
                <Link
                  key={entry.slug}
                  href={`/docs/${entry.slug}`}
                  className="group flex flex-col rounded-xl border border-border bg-card p-6 shadow-soft transition-[transform,box-shadow,border-color] duration-300 ease-out hover:scale-[1.02] hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-semibold tracking-tight">
                      {entry.title}
                    </h3>
                    <ArrowUpRight className="size-4 text-muted-foreground transition-colors group-hover:text-primary" />
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {entry.description}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
