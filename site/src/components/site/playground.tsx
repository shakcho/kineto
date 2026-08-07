"use client";

import * as React from "react";

import { cn } from "@/lib/cn";
import { getEntry, type PropDef } from "@/lib/registry";
import {
  controlsFromProps,
  playgroundConfigs,
  type Control,
  type PlaygroundControl,
} from "@/lib/playground";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

/** Resolve the control for one PlaygroundControl: explicit, else derived from the prop table. */
function resolveControl(
  pc: PlaygroundControl,
  derived: Map<string, Control>,
): Control | undefined {
  return pc.control ?? derived.get(pc.prop);
}

/** Strip the registry's quoting from a documented default (`'"default"'`/`"false"`/`"0"`). */
function unquote(value: string | undefined): string | undefined {
  return value?.replace(/^["']|["']$/g, "");
}

function initialValue(control: Control, def: PropDef | undefined, fromConfig: unknown): unknown {
  if (fromConfig !== undefined) return fromConfig;
  const d = unquote(def?.default);
  switch (control.kind) {
    case "boolean":
      return d === "true";
    case "number":
      return d !== undefined && d !== "" ? Number(d) : (control.min ?? 0);
    case "select":
      return d ?? control.options[0];
    case "text":
      return d ?? "";
  }
}

export function Playground({ slug }: { slug: string }) {
  const config = playgroundConfigs[slug];
  const entry = getEntry(slug);
  if (!config || !entry) return null;

  const { component: Component, defaultProps = {}, frame } = config;
  const propByName = new Map(entry.props.map((p) => [p.name, p]));

  // Build the ordered control list: auto-derived from the prop table (minus excludes), then
  // explicit/extra controls merged over by prop name (override existing, append new).
  const derivedList = (config.deriveControls === false ? [] : controlsFromProps(entry.props)).filter(
    (c) => !config.exclude?.includes(c.prop),
  );
  const derivedMap = new Map(derivedList.map((c) => [c.prop, c.control!] as const));

  const controls: { prop: string; label: string; control: Control }[] = [];
  const seen = new Set<string>();
  const pushControl = (pc: PlaygroundControl) => {
    const control = resolveControl(pc, derivedMap);
    if (!control) return;
    const label = pc.label ?? pc.prop;
    const existing = controls.findIndex((c) => c.prop === pc.prop);
    const item = { prop: pc.prop, label, control };
    if (existing >= 0) controls[existing] = item;
    else controls.push(item);
    seen.add(pc.prop);
  };
  derivedList.forEach((c) => pushControl(c));
  config.controls?.forEach((c) => pushControl(c));

  // Seed state: every control's initial value, plus any fixed defaultProps that aren't controls
  // (e.g. an `icon` component, `provider`, `rows`).
  const initialState = React.useMemo(() => {
    const state: Record<string, unknown> = {};
    for (const c of controls) {
      state[c.prop] = initialValue(c.control, propByName.get(c.prop), defaultProps[c.prop]);
    }
    for (const [k, v] of Object.entries(defaultProps)) {
      if (!seen.has(k)) state[k] = v;
    }
    return state;
    // Controls/config are static per slug; recompute only when the slug changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  const [state, setState] = React.useState<Record<string, unknown>>(initialState);
  React.useEffect(() => setState(initialState), [initialState]);

  const set = (prop: string, value: unknown) =>
    setState((s) => ({ ...s, [prop]: value }));

  // `children` is rendered as children, not spread as a prop.
  const { children, ...spreadProps } = state;
  const live = <Component {...spreadProps}>{children as React.ReactNode}</Component>;

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_16rem]">
      <div className="flex min-h-[20rem] items-center justify-center overflow-hidden rounded-xl border border-border bg-background [background-image:radial-gradient(hsl(var(--foreground)/0.05)_1px,transparent_1px)] [background-size:16px_16px] p-8">
        {frame ? frame(live) : live}
      </div>

      <div className="space-y-4 rounded-xl border border-border bg-muted/30 p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Props
        </p>
        {controls.map((c) => (
          <ControlRow key={c.prop} control={c.control} label={c.label} value={state[c.prop]} onChange={(v) => set(c.prop, v)} />
        ))}
      </div>
    </div>
  );
}

function ControlRow({
  control,
  label,
  value,
  onChange,
}: {
  control: Control;
  label: string;
  value: unknown;
  onChange: (value: unknown) => void;
}) {
  const id = React.useId();
  if (control.kind === "boolean") {
    return (
      <div className="flex items-center justify-between gap-3">
        <Label htmlFor={id} className="font-mono text-xs">
          {label}
        </Label>
        <Switch id={id} checked={Boolean(value)} onCheckedChange={onChange} />
      </div>
    );
  }
  if (control.kind === "select") {
    return (
      <div className="space-y-1.5">
        <Label className="font-mono text-xs">{label}</Label>
        <Select value={String(value)} onValueChange={onChange}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {control.options.map((opt) => (
              <SelectItem key={opt} value={opt}>
                {opt}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    );
  }
  if (control.kind === "number") {
    return (
      <div className="space-y-1.5">
        <Label htmlFor={id} className="font-mono text-xs">
          {label}
        </Label>
        <Input
          id={id}
          type="number"
          min={control.min}
          max={control.max}
          step={control.step}
          value={value === undefined ? "" : (value as number)}
          onChange={(e) => onChange(e.target.value === "" ? undefined : Number(e.target.value))}
        />
      </div>
    );
  }
  // text
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id} className="font-mono text-xs">
        {label}
      </Label>
      <Input
        id={id}
        value={String(value ?? "")}
        placeholder={control.placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
