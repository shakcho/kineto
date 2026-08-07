"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";

import { cn } from "@/lib/cn";

export interface CodeBlockProps {
  code: string;
  /** Pre-highlighted HTML (Shiki). Falls back to plain text when omitted. */
  html?: string;
  language?: string;
  className?: string;
}

export function CodeBlock({ code, html, language = "tsx", className }: CodeBlockProps) {
  const [copied, setCopied] = React.useState(false);
  const timeout = React.useRef<ReturnType<typeof setTimeout>>();

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      clearTimeout(timeout.current);
      timeout.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  React.useEffect(() => () => clearTimeout(timeout.current), []);

  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-xl border border-border bg-[hsl(var(--foreground)/0.03)]",
        className
      )}
    >
      <div className="flex items-center justify-between border-b border-border px-4 py-2">
        <span className="font-mono text-xs text-muted-foreground">{language}</span>
        <button
          type="button"
          onClick={onCopy}
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {copied ? (
            <Check className="size-3.5 text-primary" />
          ) : (
            <Copy className="size-3.5" />
          )}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      {html ? (
        <div
          className="max-h-[30rem] overflow-auto p-4 [&_pre]:outline-none"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      ) : (
        <pre className="max-h-[30rem] overflow-auto p-4 text-sm leading-relaxed">
          <code className="font-mono text-foreground/90">{code}</code>
        </pre>
      )}
    </div>
  );
}
