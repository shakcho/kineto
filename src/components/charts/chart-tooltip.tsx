"use client";

import * as React from "react";

export interface ChartTooltipItem {
  name?: string | number;
  value?: string | number;
  color?: string;
  dataKey?: string | number;
}

export interface ChartTooltipProps {
  active?: boolean;
  payload?: ChartTooltipItem[];
  label?: string | number;
  valueFormat?: (value: number) => string;
}

/** Themed Recharts tooltip — pass as `<Tooltip content={<ChartTooltip />} />`. */
export function ChartTooltip({
  active,
  payload,
  label,
  valueFormat,
}: ChartTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;

  return (
    <div className="rounded-lg border border-border bg-popover px-3 py-2 text-xs shadow-lift">
      {label != null ? (
        <p className="mb-1.5 font-medium text-foreground">{label}</p>
      ) : null}
      <div className="flex flex-col gap-1">
        {payload.map((item, i) => (
          <div key={i} className="flex items-center gap-2 text-muted-foreground">
            <span
              className="size-2 shrink-0 rounded-full"
              style={{ background: item.color }}
            />
            <span className="capitalize">{item.name}</span>
            <span className="ml-auto font-medium text-foreground">
              {typeof item.value === "number" && valueFormat
                ? valueFormat(item.value)
                : item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
