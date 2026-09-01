import * as React from "react";
import Link from "next/link";

import { KinetoMark } from "@/components/site/kineto-mark";

export function SiteFooter() {
  return (
    <footer className="border-t border-border py-10">
      <div className="container flex flex-col justify-between gap-6 text-sm text-muted-foreground sm:flex-row sm:items-center">
        <p className="inline-flex items-center gap-2">
          <KinetoMark className="size-4 text-brand" />
          <span className="font-display font-medium text-foreground">Kineto</span>{" "}
          — a starting point for design systems you own.
        </p>
        <nav className="flex items-center gap-5">
          <Link href="/docs" className="transition-colors hover:text-foreground">
            Components
          </Link>
          <a
            href="https://github.com/shakcho/kineto"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-foreground"
          >
            GitHub
          </a>
          <a
            href="https://github.com/shakcho/kineto/blob/main/LICENSE"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-foreground"
          >
            MIT License
          </a>
        </nav>
      </div>
    </footer>
  );
}
