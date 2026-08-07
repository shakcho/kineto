import * as React from "react";

import { cn } from "@/lib/cn";
import { CodeBlock } from "@/components/site/code-block";

export interface ComponentPreviewProps {
  /** The live, rendered demo. */
  children: React.ReactNode;
  /** Raw source for the one-click copy block. */
  code: string;
  /** Pre-highlighted source HTML (Shiki). */
  codeHtml?: string;
  /** Disable inner padding for full-bleed section blocks. */
  padded?: boolean;
  className?: string;
}

export function ComponentPreview({
  children,
  code,
  codeHtml,
  padded = true,
  className,
}: ComponentPreviewProps) {
  return (
    <div className="space-y-4">
      <div
        className={cn(
          "flex min-h-[20rem] items-center justify-center overflow-hidden rounded-xl border border-border bg-background [background-image:radial-gradient(hsl(var(--foreground)/0.05)_1px,transparent_1px)] [background-size:16px_16px]",
          padded && "p-8",
          className
        )}
      >
        <div className="w-full">{children}</div>
      </div>
      <CodeBlock code={code} html={codeHtml} />
    </div>
  );
}
