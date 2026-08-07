import * as React from "react";

const STACK = [
  ["shadcn/ui", "familiar conventions"],
  ["Tailwind CSS", "editable theme tokens"],
  ["Motion", "shared presets"],
  ["Radix UI", "accessible behavior"],
] as const;

export function ProofStrip() {
  return (
    <section aria-label="Technology compatibility" className="border-b border-border">
      <div className="container grid md:grid-cols-[1.4fr_repeat(4,1fr)]">
        <div className="flex items-center border-b border-border py-5 md:border-b-0 md:border-r md:pr-8">
          <p className="max-w-sm text-sm leading-6 text-muted-foreground">
            A considered starting point for the React stack you already use.
          </p>
        </div>
        {STACK.map(([name, detail]) => (
          <div
            key={name}
            className="border-b border-border py-5 last:border-b-0 md:border-b-0 md:border-r md:px-5 md:last:border-r-0"
          >
            <p className="text-sm font-medium text-foreground">{name}</p>
            <p className="mt-1 text-xs text-muted-foreground">{detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
