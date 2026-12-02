import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { CodeBlock } from "@/components/site/code-block";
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
          Every component is self-contained source you own. Open one to see a live preview, the
          props, and a one-click copy of the exact file that ships.
        </p>
      </div>

      <section id="design-tokens" className="mt-12 max-w-2xl scroll-mt-24 space-y-4">
        <h2 className="font-display text-2xl font-semibold tracking-tight">Design tokens</h2>
        <p className="text-muted-foreground">
          Set up the Kineto theme in your Tailwind CSS entry file. Adjust the paths relative to that
          file.
        </p>
        <CodeBlock
          language="css"
          code={`@import "tailwindcss";
@import "../node_modules/kineto/theme.css";
@source "../node_modules/kineto/dist";`}
        />
        <p className="text-muted-foreground">
          Use a CSS variable or import the corresponding JavaScript token for inline styles and
          charts. Both follow light mode, dark mode, and overrides on a parent element.
        </p>
        <CodeBlock language="css" code={`.docs-link { color: hsl(var(--link)); }`} />
        <CodeBlock
          language="tsx"
          code={`import { tokens } from "kineto/tokens";

<a href="/docs" style={{ color: tokens.color.link }}>Read the docs</a>`}
        />
        <p className="text-muted-foreground">
          Use the spacing, typography, radius, shadow, and motion groups to style your own UI. CSS
          transition durations are strings such as 280ms. For React Motion transitions, use the
          spring and tween presets from <code>kineto/motion-presets</code>.
        </p>
        <CodeBlock
          language="tsx"
          code={`import { tokens } from "kineto/tokens";

const cardStyle = {
  padding: tokens.spacing.md,
  fontSize: tokens.typography.fontSize.base,
  borderRadius: tokens.radius.lg,
  boxShadow: tokens.shadow.soft,
  transitionDuration: tokens.motion.duration.quick,
};`}
        />
        <CodeBlock
          language="css"
          code={`.custom-card {
  padding: var(--kineto-space-md);
  font-size: var(--kineto-text-base);
  border-radius: var(--radius);
  transition-duration: var(--kineto-duration-quick);
}

/* In Tailwind, use shadow-soft for the same shadow as tokens.shadow.soft. */`}
        />
      </section>

      <div className="mt-14 space-y-14">
        {categories.map((category) => (
          <section key={category}>
            <h2 className="mb-5 font-display text-2xl font-semibold tracking-tight">{category}</h2>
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
