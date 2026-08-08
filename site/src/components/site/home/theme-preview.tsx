"use client";

import * as React from "react";

import { cn } from "@/lib/cn";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";

export const ThemePreview = React.memo(function ThemePreview({
  className,
}: {
  className?: string;
}) {
  return (
    <div className={cn("space-y-4", className)}>
      <div>
        <p className="text-xs font-medium text-brand">Type specimen</p>
        <h3 className="font-display mt-2 text-3xl font-semibold leading-tight tracking-tight">
          A theme should feel like yours.
        </h3>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Color, type, corners, and controls update from the same token set.
        </p>
      </div>

      <div className="rounded-lg border border-border bg-card p-4 shadow-soft">
        <label htmlFor="theme-preview-name" className="text-sm font-medium">
          Project name
        </label>
        <Input
          id="theme-preview-name"
          value="Northstar"
          readOnly
          className="mt-2"
        />

        <div className="mt-4 flex flex-wrap gap-2">
          <Button size="sm" variant="brand">Save changes</Button>
          <Button size="sm" variant="outline">Preview</Button>
        </div>
      </div>

      <div className="rounded-lg border border-border bg-card p-4 shadow-soft">
        <div className="flex flex-wrap gap-2">
          <Badge variant="success" dot>Active</Badge>
          <Badge variant="warning" dot>Pending</Badge>
          <Badge variant="destructive">Blocked</Badge>
        </div>

        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Profile setup</span>
            <span className="font-medium tabular-nums">68%</span>
          </div>
          <Progress value={68} indicatorClassName="bg-brand" />
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
          <div>
            <p className="text-sm font-medium">Weekly summary</p>
            <p className="mt-1 text-xs text-muted-foreground">One email every Friday.</p>
          </div>
          <Switch defaultChecked aria-label="Weekly summary preview" />
        </div>
      </div>

      <div>
        <p className="mb-2 text-xs font-medium text-muted-foreground">Gradients</p>
        <div className="grid grid-cols-3 gap-1.5">
          <span
            className="h-8 rounded-sm border border-foreground/10 bg-gradient-brand"
            aria-label="Brand gradient"
          />
          <span
            className="h-8 rounded-sm border border-foreground/10 bg-gradient-brand-soft"
            aria-label="Soft brand gradient"
          />
          <span
            className="h-8 rounded-sm border border-foreground/10 bg-gradient-mesh"
            aria-label="Mesh gradient"
          />
        </div>
      </div>

      <div>
        <p className="mb-2 text-xs font-medium text-muted-foreground">Chart palette</p>
        <div className="grid grid-cols-5 gap-1.5">
          {[1, 2, 3, 4, 5].map((token) => (
            <span
              key={token}
              className="h-8 rounded-sm border border-foreground/10"
              style={{ background: `hsl(var(--chart-${token}))` }}
              aria-label={`Chart color ${token}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
});
