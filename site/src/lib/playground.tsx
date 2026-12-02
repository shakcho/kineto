/* -------------------------------------------------------------------------------------------------
 * kineto — props Playground configuration
 *
 * A lightweight, in-docs "Storybook" controls layer: render the REAL component live and re-render
 * it as the reader toggles props. Most controls are derived automatically from the prop metadata
 * already in `registry.tsx` (`controlsFromProps`), so a config usually only supplies the component,
 * a few sensible default props, and any extra controls (like `disabled`/`children`) that aren't in
 * the public prop table.
 *
 * Scope is intentionally the primitives where a single element + a prop matrix is meaningful.
 * Compound/page components without a config fall back to their static demo on the doc page.
 * ----------------------------------------------------------------------------------------------- */
import type { ComponentType, ReactNode } from "react";
import { Sparkles } from "lucide-react";

import type { PropDef } from "@/lib/registry";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { Stack } from "@/components/ui/stack";
import { Flex } from "@/components/ui/flex";
import { Grid } from "@/components/ui/grid";
import { Kbd } from "@/components/ui/kbd";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Masonry } from "@/components/ui/masonry";
import { NotificationCenter } from "@/components/ui/notification-center";
import { Alert } from "@/components/ui/alert";
import { Spinner } from "@/components/ui/spinner";
import { StatusDot } from "@/components/ui/status-dot";
import { Tag } from "@/components/ui/tag";
import { SocialButton } from "@/components/ui/social-button";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FeaturedIcon } from "@/components/ui/featured-icon";
import { GradientBorder } from "@/components/ui/gradient-border";
import { GradientText } from "@/components/ui/gradient-text";

export type Control =
  | { kind: "select"; options: string[] }
  | { kind: "boolean" }
  | { kind: "text"; placeholder?: string }
  | { kind: "number"; min?: number; max?: number; step?: number };

export interface PlaygroundControl {
  prop: string;
  label?: string;
  /** Omit to derive the control from the registry prop metadata. */
  control?: Control;
}

export interface PlaygroundConfig {
  // Registry entries supply different component props at runtime.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  component: ComponentType<any>;
  /** Initial prop values (may include `children`). */
  defaultProps?: Record<string, unknown>;
  /** Explicit/extra controls; merged over the auto-derived ones by prop name. */
  controls?: PlaygroundControl[];
  /** Set false to skip auto-deriving controls from the prop table. */
  deriveControls?: boolean;
  /** Derived prop names to drop (e.g. `asChild`). */
  exclude?: string[];
  /** Wrap the live element so it's visible (e.g. give a `Separator`/`Progress` width). */
  frame?: (node: ReactNode) => ReactNode;
}

/** Pull `"a" | "b" | "c"` members out of a registry prop `type` string. */
function unionOptions(type: string): string[] | null {
  const members = type.match(/"([^"]+)"/g);
  if (!members) return null;
  // Confirm the whole type is just those quoted members joined by `|` (a pure string-literal union).
  const skeleton = type.replace(/"[^"]+"/g, "").replace(/[|\s]/g, "");
  if (skeleton !== "") return null;
  return members.map((m) => m.slice(1, -1));
}

/**
 * Derive interactive controls straight from a component's documented props. Boolean → toggle,
 * string-literal union → select, number → number. Anything else (ReactNode, callbacks, spread
 * props, compound rows like "checked / defaultChecked") is skipped — supply those via `controls`.
 */
export function controlsFromProps(props: PropDef[]): PlaygroundControl[] {
  const out: PlaygroundControl[] = [];
  for (const p of props) {
    if (p.name.startsWith("...") || /[\s/]/.test(p.name)) continue;
    if (p.type === "boolean") out.push({ prop: p.name, control: { kind: "boolean" } });
    else if (p.type === "number") out.push({ prop: p.name, control: { kind: "number" } });
    else {
      const options = unionOptions(p.type);
      if (options) out.push({ prop: p.name, control: { kind: "select", options } });
    }
  }
  return out;
}

/** Sample tiles used as the children of the layout-primitive playgrounds. */
function layoutBoxes(count: number) {
  return Array.from({ length: count }, (_, i) => (
    <div
      key={i}
      className="flex min-h-12 min-w-12 items-center justify-center rounded-lg border border-border bg-primary/10 px-4 py-3 text-sm font-medium text-primary"
    >
      {i + 1}
    </div>
  ));
}

export const playgroundConfigs: Record<string, PlaygroundConfig> = {
  button: {
    component: Button,
    defaultProps: { children: "Button" },
    exclude: ["asChild"],
    controls: [
      { prop: "children", label: "label", control: { kind: "text" } },
      { prop: "disabled", control: { kind: "boolean" } },
    ],
  },
  badge: {
    component: Badge,
    defaultProps: { children: "Badge" },
    controls: [{ prop: "children", label: "label", control: { kind: "text" } }],
  },
  tag: {
    component: Tag,
    defaultProps: { children: "Tag" },
    controls: [{ prop: "children", label: "label", control: { kind: "text" } }],
  },
  alert: {
    component: Alert,
    defaultProps: { title: "Heads up", children: "This is an alert with a short description." },
    exclude: [],
    controls: [
      { prop: "title", control: { kind: "text" } },
      { prop: "children", label: "body", control: { kind: "text" } },
    ],
    frame: (node) => <div className="w-full max-w-md">{node}</div>,
  },
  spinner: { component: Spinner },
  "status-dot": {
    component: StatusDot,
    defaultProps: { status: "online", size: "md" },
    frame: (node) => <div className="scale-[2]">{node}</div>,
  },
  "notification-center": {
    component: NotificationCenter,
    defaultProps: {
      items: [
        { tag: "New", title: "Bento & Masonry layouts", date: Date.now() - 2 * 60 * 60 * 1000 },
        { tag: "Improved", title: "Subtler card hover", date: Date.now() - 26 * 60 * 60 * 1000 },
        { tag: "Fix", title: "Truncate tooltip", date: Date.now() - 5 * 24 * 60 * 60 * 1000 },
      ],
    },
  },
  kbd: {
    component: Kbd,
    defaultProps: { children: "K" },
    controls: [{ prop: "children", label: "key", control: { kind: "text" } }],
    frame: (node) => <div className="text-base">{node}</div>,
  },
  "scroll-area": {
    component: ScrollArea,
    defaultProps: {
      className: "h-44 w-full max-w-xs rounded-xl border border-border",
      children: (
        <div className="flex flex-col p-2">
          {Array.from({ length: 12 }, (_, i) => (
            <div key={i} className="rounded-lg px-3 py-2.5 text-sm hover:bg-muted">
              Item {i + 1}
            </div>
          ))}
        </div>
      ),
    },
    frame: (node) => <div className="w-full">{node}</div>,
  },
  masonry: {
    component: Masonry,
    defaultProps: {
      columns: 3,
      gap: "md",
      children: [120, 80, 150, 100, 130, 90].map((h, i) => (
        <div
          key={i}
          className="flex items-end rounded-xl border border-border bg-card p-3 shadow-soft"
          style={{ height: h }}
        >
          <span className="text-xs text-muted-foreground">{i + 1}</span>
        </div>
      )),
    },
    frame: (node) => <div className="w-full">{node}</div>,
  },
  stack: {
    component: Stack,
    exclude: ["asChild"],
    defaultProps: { gap: "md", children: layoutBoxes(3) },
    frame: (node) => <div className="w-full max-w-xs">{node}</div>,
  },
  flex: {
    component: Flex,
    exclude: ["asChild"],
    defaultProps: { gap: "md", align: "center", children: layoutBoxes(3) },
    frame: (node) => <div className="w-full">{node}</div>,
  },
  grid: {
    component: Grid,
    exclude: ["asChild"],
    defaultProps: { cols: 3, gap: "md", children: layoutBoxes(6) },
    frame: (node) => <div className="w-full">{node}</div>,
  },
  container: {
    component: Container,
    exclude: ["asChild"],
    defaultProps: {
      size: "sm",
      children: (
        <div className="rounded-xl border border-dashed border-border bg-muted/30 py-8 text-center text-sm text-muted-foreground">
          content column
        </div>
      ),
    },
    frame: (node) => <div className="w-full">{node}</div>,
  },
  "social-button": {
    component: SocialButton,
    defaultProps: { provider: "google", label: "Continue with Google" },
    controls: [{ prop: "label", control: { kind: "text" } }],
  },
  separator: {
    component: Separator,
    frame: (node) => (
      <div className="flex h-24 w-full max-w-md items-center justify-center px-8">{node}</div>
    ),
  },
  progress: {
    component: Progress,
    defaultProps: { value: 60 },
    controls: [{ prop: "value", control: { kind: "number", min: 0, max: 100, step: 1 } }],
    frame: (node) => <div className="w-full max-w-md">{node}</div>,
  },
  switch: {
    component: Switch,
    deriveControls: false,
    defaultProps: { checked: true },
    controls: [
      { prop: "checked", control: { kind: "boolean" } },
      { prop: "disabled", control: { kind: "boolean" } },
    ],
  },
  checkbox: {
    component: Checkbox,
    deriveControls: false,
    defaultProps: { checked: true },
    controls: [
      { prop: "checked", control: { kind: "boolean" } },
      { prop: "disabled", control: { kind: "boolean" } },
    ],
  },
  input: {
    component: Input,
    deriveControls: false,
    defaultProps: { placeholder: "you@example.com" },
    controls: [
      { prop: "placeholder", control: { kind: "text" } },
      { prop: "disabled", control: { kind: "boolean" } },
    ],
    frame: (node) => <div className="w-full max-w-sm">{node}</div>,
  },
  textarea: {
    component: Textarea,
    deriveControls: false,
    defaultProps: { placeholder: "Write a message…", rows: 4 },
    controls: [
      { prop: "placeholder", control: { kind: "text" } },
      { prop: "disabled", control: { kind: "boolean" } },
    ],
    frame: (node) => <div className="w-full max-w-sm">{node}</div>,
  },
  "featured-icon": {
    component: FeaturedIcon,
    defaultProps: { icon: Sparkles },
  },
  "gradient-text": {
    component: GradientText,
    defaultProps: {
      children: "Unmistakable",
      className: "font-display text-4xl font-semibold tracking-tight",
    },
    controls: [{ prop: "children", label: "text", control: { kind: "text" } }],
  },
  "gradient-border": {
    component: GradientBorder,
    defaultProps: {
      className: "rounded-xl",
      children: (
        <div className="rounded-xl bg-card px-6 py-5 text-sm text-muted-foreground">
          Any content, ringed.
        </div>
      ),
    },
    controls: [{ prop: "width", control: { kind: "number", min: 1, max: 6, step: 1 } }],
  },
};

export function hasPlayground(slug: string): boolean {
  return Object.prototype.hasOwnProperty.call(playgroundConfigs, slug);
}
