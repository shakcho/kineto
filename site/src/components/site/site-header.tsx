import * as React from "react";
import Link from "next/link";

import { KinetoMark } from "@/components/site/kineto-mark";
import { ThemeEditorDialog } from "@/components/site/theme-editor-dialog";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/92 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between gap-6">
        <Link href="/" className="group inline-flex items-center gap-2.5">
          <KinetoMark className="size-6 text-brand transition-colors group-hover:text-foreground" />
          <span className="font-display text-xl font-semibold tracking-tight">
            Kineto
          </span>
        </Link>

        <nav className="flex items-center gap-1 text-sm">
          <Link
            href="/docs"
            className="rounded-md px-3 py-2 text-muted-foreground transition-colors hover:text-foreground"
          >
            Components
          </Link>
          <ThemeEditorDialog />
          <a
            href="https://github.com/shakcho/kineto"
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-md px-3 py-2 text-muted-foreground transition-colors hover:text-foreground sm:block"
          >
            GitHub
          </a>
        </nav>
      </div>
    </header>
  );
}
