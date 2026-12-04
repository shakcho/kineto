import type { ComponentType } from "react";

import { AbstractArtDemo } from "@/components/site/abstract-art-demo";
import * as demos from "@/components/site/demos";
import { OnboardingSplashDemo } from "@/components/site/onboarding-splash-demo";
import { abstractArtVariants } from "@/components/ui/abstract-art/types";

export interface PropDef {
  name: string;
  type: string;
  default?: string;
  description: string;
}

export type RegistryCategory = "Primitives" | "Application" | "Data Display" | "Charts";

export interface RegistryEntry {
  slug: string;
  title: string;
  category: RegistryCategory;
  description: string;
  sourcePath: string;
  motionNote: string;
  demo: ComponentType;
  fullBleed?: boolean;
  props: PropDef[];
}

export const registry: RegistryEntry[] = [
  /* ---- Primitives -------------------------------------------------------------------------- */
  {
    slug: "button",
    title: "Button",
    category: "Primitives",
    description:
      "cva-driven button with the library's standardized hover-lift and tap-scale presets.",
    sourcePath: "src/components/ui/button.tsx",
    motionNote: "interaction.tap (press) on spring.snappy; color hover only — no position shift",
    demo: demos.ButtonDemo,
    props: [
      {
        name: "variant",
        type: '"default" | "brand" | "gradient" | "secondary" | "outline" | "ghost" | "destructive" | "link"',
        default: '"default"',
        description: "Visual style.",
      },
      {
        name: "size",
        type: '"sm" | "default" | "lg" | "pill" | "icon"',
        default: '"default"',
        description: "Control sizing.",
      },
      {
        name: "asChild",
        type: "boolean",
        default: "false",
        description: "Render as the child element (motion presets omitted).",
      },
    ],
  },
  {
    slug: "badge",
    title: "Badge",
    category: "Primitives",
    description: "Soft status label with semantic variants and an optional leading dot.",
    sourcePath: "src/components/ui/badge.tsx",
    motionNote: "none — intentionally static",
    demo: demos.BadgeDemo,
    props: [
      {
        name: "variant",
        type: '"default" | "brand" | "gradient" | "secondary" | "outline" | "success" | "warning" | "destructive" | "solid"',
        default: '"default"',
        description: "Visual style.",
      },
      { name: "dot", type: "boolean", default: "false", description: "Show a leading status dot." },
    ],
  },
  {
    slug: "card",
    title: "Card",
    category: "Primitives",
    description:
      "Content surface with an opt-in hover lift and the usual header/content/footer parts.",
    sourcePath: "src/components/ui/card.tsx",
    motionNote: "interaction.cardHover on spring.soft (when hoverable)",
    demo: demos.CardDemo,
    props: [
      {
        name: "hoverable",
        type: "boolean",
        default: "false",
        description: "Enable the standardized hover-lift.",
      },
    ],
  },
  {
    slug: "container",
    title: "Container",
    category: "Primitives",
    description:
      "Centered, padded content column with width presets — the component form of the .container utility.",
    sourcePath: "src/components/ui/container.tsx",
    motionNote: "none — layout primitive",
    demo: demos.ContainerDemo,
    props: [
      {
        name: "size",
        type: '"sm" | "default" | "lg" | "xl" | "prose" | "full"',
        default: '"default"',
        description: "Max-width preset (sm → reading width, full → no cap).",
      },
      {
        name: "asChild",
        type: "boolean",
        default: "false",
        description: "Render as the child element (e.g. a <section> or <main>) instead of a <div>.",
      },
    ],
  },
  {
    slug: "stack",
    title: "Stack",
    category: "Primitives",
    description:
      "Stack children in a line with a consistent gap — vertical by default. Replaces ad-hoc space-y / mt utilities.",
    sourcePath: "src/components/ui/stack.tsx",
    motionNote: "none — layout primitive",
    demo: demos.StackDemo,
    props: [
      {
        name: "direction",
        type: '"vertical" | "horizontal"',
        default: '"vertical"',
        description: "Lay children out in a column or a row.",
      },
      {
        name: "gap",
        type: '"none" | "xs" | "sm" | "md" | "lg" | "xl" | "2xl"',
        default: '"md"',
        description: "Space between children, from the shared gap scale.",
      },
      {
        name: "align",
        type: '"start" | "center" | "end" | "stretch" | "baseline"',
        default: '"stretch"',
        description: "Cross-axis alignment (align-items).",
      },
      {
        name: "justify",
        type: '"start" | "center" | "end" | "between" | "around" | "evenly"',
        default: '"start"',
        description: "Main-axis distribution (justify-content).",
      },
      {
        name: "wrap",
        type: "boolean",
        default: "false",
        description: "Allow children to wrap onto multiple lines.",
      },
      {
        name: "asChild",
        type: "boolean",
        default: "false",
        description: "Render as the child element instead of a <div>.",
      },
    ],
  },
  {
    slug: "flex",
    title: "Flex",
    category: "Primitives",
    description:
      "The general flexbox wrapper — direction, alignment, justification, wrapping, and a gap from the shared scale.",
    sourcePath: "src/components/ui/flex.tsx",
    motionNote: "none — layout primitive",
    demo: demos.FlexDemo,
    props: [
      {
        name: "direction",
        type: '"row" | "row-reverse" | "col" | "col-reverse"',
        default: '"row"',
        description: "Flex direction.",
      },
      {
        name: "gap",
        type: '"none" | "xs" | "sm" | "md" | "lg" | "xl" | "2xl"',
        default: '"none"',
        description: "Space between children, from the shared gap scale.",
      },
      {
        name: "align",
        type: '"start" | "center" | "end" | "stretch" | "baseline"',
        default: '"stretch"',
        description: "Cross-axis alignment (align-items).",
      },
      {
        name: "justify",
        type: '"start" | "center" | "end" | "between" | "around" | "evenly"',
        default: '"start"',
        description: "Main-axis distribution (justify-content).",
      },
      {
        name: "wrap",
        type: "boolean",
        default: "false",
        description: "Allow children to wrap onto multiple lines.",
      },
      {
        name: "inline",
        type: "boolean",
        default: "false",
        description: "Render as inline-flex instead of flex.",
      },
      {
        name: "asChild",
        type: "boolean",
        default: "false",
        description: "Render as the child element instead of a <div>.",
      },
    ],
  },
  {
    slug: "grid",
    title: "Grid",
    category: "Primitives",
    description:
      "CSS grid wrapper with a column count and a gap from the shared scale. Layer responsive cols via className.",
    sourcePath: "src/components/ui/grid.tsx",
    motionNote: "none — layout primitive",
    demo: demos.GridDemo,
    props: [
      {
        name: "cols",
        type: "1 | 2 | 3 | 4 | 5 | 6 | 12",
        default: "1",
        description: "Column count. For responsive layouts add breakpoint utilities via className.",
      },
      {
        name: "gap",
        type: '"none" | "xs" | "sm" | "md" | "lg" | "xl" | "2xl"',
        default: '"md"',
        description: "Space between cells, from the shared gap scale.",
      },
      {
        name: "align",
        type: '"start" | "center" | "end" | "stretch"',
        description: "Cell block-axis alignment (align-items).",
      },
      {
        name: "justify",
        type: '"start" | "center" | "end" | "stretch"',
        description: "Cell inline-axis alignment (justify-items).",
      },
      { name: "flow", type: '"row" | "col" | "dense"', description: "Grid auto-flow." },
      {
        name: "asChild",
        type: "boolean",
        default: "false",
        description: "Render as the child element instead of a <div>.",
      },
    ],
  },
  {
    slug: "spacer",
    title: "Spacer",
    category: "Primitives",
    description:
      "Explicit whitespace from the shared scale — fixed by size, or grow to push items apart in a flex run.",
    sourcePath: "src/components/ui/spacer.tsx",
    motionNote: "none — layout primitive",
    demo: demos.SpacerDemo,
    props: [
      {
        name: "size",
        type: '"none" | "xs" | "sm" | "md" | "lg" | "xl" | "2xl"',
        default: '"md"',
        description: "Fixed size from the shared scale (ignored when grow).",
      },
      {
        name: "axis",
        type: '"vertical" | "horizontal"',
        default: '"vertical"',
        description: "Which axis the space occupies.",
      },
      {
        name: "grow",
        type: "boolean",
        default: "false",
        description: "Fill available space in a flex parent instead of a fixed size.",
      },
    ],
  },
  {
    slug: "bento-grid",
    title: "Bento Grid",
    category: "Primitives",
    description:
      "Asymmetric grid of tiles that span varied columns and rows — pair BentoGrid with BentoCard cells.",
    sourcePath: "src/components/ui/bento-grid.tsx",
    motionNote: "fadeUp reveal on scroll (viewportOnce) + interaction.cardHover lift per tile",
    demo: demos.BentoGridDemo,
    fullBleed: true,
    props: [
      {
        name: "BentoGrid columns",
        type: "2 | 3 | 4",
        default: "3",
        description: "Columns from the md breakpoint up; tiles stack to one column below it.",
      },
      {
        name: "BentoCard colSpan",
        type: "1 | 2 | 3",
        default: "1",
        description: "Columns a tile spans (md+).",
      },
      {
        name: "BentoCard rowSpan",
        type: "1 | 2",
        default: "1",
        description: "Rows a tile spans (md+).",
      },
      {
        name: "BentoCard icon",
        type: "LucideIcon",
        description: "Optional leading icon in a soft badge.",
      },
      { name: "BentoCard title", type: "ReactNode", description: "Optional tile heading." },
      {
        name: "BentoCard description",
        type: "ReactNode",
        description: "Optional supporting line under the heading.",
      },
    ],
  },
  {
    slug: "typography",
    title: "Typography",
    category: "Primitives",
    description:
      "Text and Title apply the shared type styles while letting you choose the HTML element.",
    sourcePath: "src/components/ui/typography.tsx",
    motionNote: "Static",
    demo: demos.TypographyDemo,
    props: [
      {
        name: "as",
        type: "Text: p | span | div. Title: h1–h6",
        default: "Text: p. Title: h2",
        description: "HTML element.",
      },
      {
        name: "size",
        type: "Text: sm | base | lg. Title: sm | md | lg",
        default: "Text: base. Title: md",
        description: "Visual size.",
      },
      {
        name: "tone",
        type: '"default" | "muted"',
        default: '"default"',
        description: "Text color. Applies to Text.",
      },
    ],
  },
  {
    slug: "field",
    title: "Field",
    category: "Primitives",
    description:
      "Connects a control to its label, help text, and error. Use FieldSet and FieldLegend to group related controls.",
    sourcePath: "src/components/ui/field.tsx",
    motionNote: "Static",
    demo: demos.FieldDemo,
    props: [
      { name: "label", type: "ReactNode", description: "Visible label for the control." },
      {
        name: "description",
        type: "ReactNode",
        description: "Help text announced with the control.",
      },
      {
        name: "error",
        type: "ReactNode",
        description: "Error message. Also marks the control invalid.",
      },
      {
        name: "children",
        type: "ReactElement",
        description: "One labelable control that forwards id and ARIA props.",
      },
    ],
  },
  {
    slug: "input-group",
    title: "Input Group",
    category: "Primitives",
    description: "Add adornments to a text input or a footer to a textarea.",
    sourcePath: "src/components/ui/input-group.tsx",
    motionNote: "Focus ring follows keyboard focus within the group.",
    demo: demos.InputGroupDemo,
    props: [
      { name: "startAdornment", type: "ReactNode", description: "Content before the input." },
      { name: "endAdornment", type: "ReactNode", description: "Content after the input." },
      {
        name: "footer",
        type: "ReactNode",
        description: "Content below the control in InputGroupTextarea.",
      },
      {
        name: "containerClassName",
        type: "string",
        description:
          "Classes for the outer group. The input receives className and native input props.",
      },
    ],
  },
  {
    slug: "input",
    title: "Input",
    category: "Primitives",
    description: "Themed text input with a focus ring; pairs with Label.",
    sourcePath: "src/components/ui/input.tsx",
    motionNote: "none — focus handled by CSS ring",
    demo: demos.InputDemo,
    props: [
      {
        name: "...props",
        type: "InputHTMLAttributes",
        description: "All native input attributes are forwarded.",
      },
    ],
  },
  {
    slug: "separator",
    title: "Separator",
    category: "Primitives",
    description: "Radix separator for horizontal or vertical dividers.",
    sourcePath: "src/components/ui/separator.tsx",
    motionNote: "none",
    demo: demos.SeparatorDemo,
    props: [
      {
        name: "orientation",
        type: '"horizontal" | "vertical"',
        default: '"horizontal"',
        description: "Divider direction.",
      },
    ],
  },
  {
    slug: "switch",
    title: "Switch",
    category: "Primitives",
    description: "Radix switch with a Motion-driven thumb that springs between states.",
    sourcePath: "src/components/ui/switch.tsx",
    motionNote: "thumb x on spring.snappy",
    demo: demos.SwitchDemo,
    props: [
      {
        name: "checked / defaultChecked",
        type: "boolean",
        description: "Controlled or uncontrolled state.",
      },
      {
        name: "onCheckedChange",
        type: "(checked: boolean) => void",
        description: "Fires on toggle.",
      },
    ],
  },
  {
    slug: "tooltip",
    title: "Tooltip",
    category: "Primitives",
    description:
      "Radix tooltip that springs out from its trigger. Provider is embedded — no wiring.",
    sourcePath: "src/components/ui/tooltip.tsx",
    motionNote: "scale/opacity on spring.snappy from Radix transform origin",
    demo: demos.TooltipDemo,
    props: [
      {
        name: "delayDuration",
        type: "number",
        default: "200",
        description: "Hover delay before showing (ms).",
      },
    ],
  },
  {
    slug: "avatar",
    title: "Avatar",
    category: "Primitives",
    description:
      "Radix avatar with image + fallback, plus a stacked AvatarGroup with sized +N overflow and a names tooltip.",
    sourcePath: "src/components/ui/avatar.tsx",
    motionNote: "AvatarGroup +N chip uses the shared Tooltip",
    demo: demos.AvatarDemo,
    props: [
      {
        name: "AvatarGroup max",
        type: "number",
        description: "Cap shown avatars; the rest collapse to a +N chip.",
      },
      {
        name: "AvatarGroup size",
        type: '"sm" | "md" | "lg" | "xl"',
        default: '"md"',
        description:
          "Sizes every avatar and the +N chip together; per-avatar className still wins.",
      },
      {
        name: "AvatarGroup tooltip",
        type: "boolean",
        default: "true",
        description:
          "Show a tooltip on the +N chip listing the hidden people (by title / aria-label / image alt).",
      },
    ],
  },
  {
    slug: "status-dot",
    title: "Status Dot",
    category: "Primitives",
    description: "Online/away/busy/offline presence indicator — the natural complement to Avatar.",
    sourcePath: "src/components/ui/status-dot.tsx",
    motionNote: "optional CSS pulse (animate-ping) for live presence",
    demo: demos.StatusDotDemo,
    props: [
      {
        name: "status",
        type: '"online" | "away" | "busy" | "offline"',
        default: '"offline"',
        description: "Presence state → dot color.",
      },
      { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Dot size." },
      {
        name: "ping",
        type: "boolean",
        default: "false",
        description: "Animate a soft pulse (good for live/online).",
      },
      {
        name: "ring",
        type: "boolean",
        default: "false",
        description: "Add a surface-colored ring when overlaying on an avatar.",
      },
      {
        name: "label",
        type: "string",
        description: "Accessible label; defaults to the capitalized status.",
      },
    ],
  },
  {
    slug: "relative-time",
    title: "Relative Time",
    category: "Primitives",
    description:
      '"2h ago" that auto-updates as time passes and reveals the absolute timestamp on hover. Formatting lives in the shared time system.',
    sourcePath: "src/components/ui/relative-time.tsx",
    motionNote: "tooltip scale-in (shared Tooltip)",
    demo: demos.RelativeTimeDemo,
    props: [
      {
        name: "date",
        type: "Date | number | string",
        description: "The moment to describe (Date, epoch ms, or parseable string).",
      },
      {
        name: "tooltip",
        type: "boolean",
        default: "true",
        description: "Reveal the absolute timestamp in a tooltip on hover/focus.",
      },
      {
        name: "live",
        type: "boolean",
        default: "true",
        description: "Keep the label ticking; disable for static/archival contexts.",
      },
    ],
  },
  {
    slug: "truncate",
    title: "Truncate",
    category: "Primitives",
    description:
      "Clamps text to N lines and shows a tooltip with the full value — but only when actually truncated.",
    sourcePath: "src/components/ui/truncate.tsx",
    motionNote: "tooltip scale-in (shared Tooltip)",
    demo: demos.TruncateDemo,
    props: [
      {
        name: "lines",
        type: "number",
        default: "1",
        description: "Lines before clamping (1 = single-line ellipsis).",
      },
      {
        name: "tooltip",
        type: "ReactNode",
        description: "Tooltip content when clipped; defaults to children.",
      },
    ],
  },
  {
    slug: "scroll-area",
    title: "Scroll Area",
    category: "Primitives",
    description:
      "Custom-styled scrollbars plus fade-edge masks that appear only on edges with more content. A quiet upgrade for any overflowing region.",
    sourcePath: "src/components/ui/scroll-area.tsx",
    motionNote: "none — fade mask follows scroll position",
    demo: demos.ScrollAreaDemo,
    props: [
      {
        name: "orientation",
        type: '"vertical" | "horizontal" | "both"',
        default: '"vertical"',
        description: "Which scrollbar(s) to show.",
      },
      {
        name: "fade",
        type: "boolean",
        default: "true",
        description: "Fade content out at the edges it can still scroll toward.",
      },
      {
        name: "fadeSize",
        type: "string",
        default: '"2rem"',
        description: "Length of the fade region (any CSS length).",
      },
    ],
  },
  {
    slug: "masonry",
    title: "Masonry",
    category: "Primitives",
    description:
      "Variable-height grid via CSS columns — the organic cousin of the fixed-cell Bento Grid. Items of any height tile without gaps.",
    sourcePath: "src/components/ui/masonry.tsx",
    motionNote: "none — layout primitive",
    demo: demos.MasonryDemo,
    fullBleed: true,
    props: [
      {
        name: "columns",
        type: "1 | 2 | 3 | 4 | 5",
        default: "3",
        description: "Number of columns.",
      },
      {
        name: "gap",
        type: '"none" | "xs" | "sm" | "md" | "lg" | "xl" | "2xl"',
        default: '"md"',
        description: "Space between items, from the shared gap scale.",
      },
    ],
  },
  {
    slug: "dock",
    title: "Dock",
    category: "Primitives",
    description:
      "macOS-style dock — icons magnify as the pointer nears them. Pair Dock with DockItem cells.",
    sourcePath: "src/components/ui/dock.tsx",
    motionNote: "pointer-distance → size, smoothed by a spring (useSpring)",
    demo: demos.DockDemo,
    props: [
      { name: "baseSize", type: "number", default: "44", description: "Resting icon size in px." },
      {
        name: "magnifiedSize",
        type: "number",
        default: "72",
        description: "Peak size of the icon under the pointer.",
      },
      {
        name: "range",
        type: "number",
        default: "140",
        description: "Pointer distance (px) over which magnification falls off.",
      },
    ],
  },
  {
    slug: "inline-edit",
    title: "Inline Edit",
    category: "Primitives",
    description:
      "Click-to-edit text that swaps to an input in place and saves optimistically — rolls back if the save rejects. Removes a class of one-off edit modals.",
    sourcePath: "src/components/ui/inline-edit.tsx",
    motionNote: "none",
    demo: demos.InlineEditDemo,
    props: [
      { name: "value", type: "string", description: "The current value." },
      {
        name: "onSave",
        type: "(value: string) => void | Promise<void>",
        description: "Persist a new value; if it rejects, the edit rolls back.",
      },
      {
        name: "placeholder",
        type: "string",
        default: '"Empty"',
        description: "Shown when the value is empty.",
      },
      {
        name: "multiline",
        type: "boolean",
        default: "false",
        description: "Use a textarea (Shift+Enter for newlines).",
      },
    ],
  },
  {
    slug: "copy-button",
    title: "Copy Button",
    category: "Primitives",
    description: "The little copy button with the check-mark flip — done once, consistently.",
    sourcePath: "src/components/ui/copy-button.tsx",
    motionNote: "icon scale-swap (AnimatePresence) on copy",
    demo: demos.CopyButtonDemo,
    props: [
      { name: "value", type: "string", description: "Text written to the clipboard." },
      {
        name: "timeout",
        type: "number",
        default: "2000",
        description: "How long (ms) to show the success state.",
      },
      {
        name: "onCopy",
        type: "(value: string) => void",
        description: "Called after a successful copy.",
      },
    ],
  },
  {
    slug: "kbd",
    title: "Kbd",
    category: "Primitives",
    description:
      "Canonical keyboard-key display (⌘ K). Compose several for a chord; pairs with the Command menu.",
    sourcePath: "src/components/ui/kbd.tsx",
    motionNote: "none",
    demo: demos.KbdDemo,
    props: [
      { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Key size." },
    ],
  },
  {
    slug: "code-block",
    title: "Code Block",
    category: "Primitives",
    description:
      "Filename tab, copy button, line numbers, and line highlighting. Bring your own highlighter (pass pre-highlighted HTML) — none is bundled.",
    sourcePath: "src/components/ui/code-block.tsx",
    motionNote: "copy button flip",
    demo: demos.CodeBlockDemo,
    fullBleed: true,
    props: [
      {
        name: "code",
        type: "string",
        description: "Raw source — used for copy and the plain render.",
      },
      { name: "filename", type: "string", description: "Optional filename shown in a tab." },
      { name: "language", type: "string", description: "Language label / highlighter hint." },
      {
        name: "html",
        type: "string",
        description: "Pre-highlighted HTML (e.g. Shiki); rendered as-is when set.",
      },
      {
        name: "showLineNumbers",
        type: "boolean",
        default: "false",
        description: "Show a line-number gutter (plain render).",
      },
      {
        name: "highlightLines",
        type: "number[]",
        description: "1-based lines to emphasize (plain render).",
      },
    ],
  },
  {
    slug: "confetti",
    title: "Confetti",
    category: "Primitives",
    description:
      "Celebration burst for success moments (checkout, onboarding done). Self-contained Motion particles — no canvas, no extra dependency. Honors reduced motion.",
    sourcePath: "src/components/ui/confetti.tsx",
    motionNote: "particle launch + gravity arc; fires nothing under reduced motion",
    demo: demos.ConfettiDemo,
    props: [
      {
        name: "fire()",
        type: "(opts?: { origin? }) => void",
        description: "Imperative ref handle — call from any event to launch a burst.",
      },
      { name: "particleCount", type: "number", default: "80", description: "Particles per burst." },
      {
        name: "colors",
        type: "string[]",
        description: "Particle colors (defaults to brand/success/warning/ink).",
      },
      {
        name: "spread",
        type: "number",
        default: "70",
        description: "Cone width of the launch, in degrees.",
      },
      {
        name: "duration",
        type: "number",
        default: "2.2",
        description: "Seconds each particle lives.",
      },
      {
        name: "fireOnMount",
        type: "boolean",
        default: "false",
        description: "Fire once when mounted (e.g. a success screen).",
      },
    ],
  },
  {
    slug: "theme-switcher",
    title: "Theme Switcher",
    category: "Primitives",
    description:
      "System / light / dark tri-state that drives the .dark class and persists to localStorage, with a View-Transitions circular reveal from the clicked control. Exports a useTheme hook too.",
    sourcePath: "src/components/ui/theme-switcher.tsx",
    motionNote: "layoutId pill indicator; View Transitions circular reveal on switch",
    demo: demos.ThemeSwitcherDemo,
    props: [
      {
        name: "useTheme()",
        type: "() => { theme, setTheme, mounted }",
        description: "Hook to read/set the theme from anywhere.",
      },
    ],
  },
  {
    slug: "notification-center",
    title: "Notification Center",
    category: "Primitives",
    description:
      'A bell trigger with an unread dot opens a scrollable list of recent items — activity, mentions, or a "what\'s new" changelog. Composes Popover + ScrollArea + Badge + RelativeTime.',
    sourcePath: "src/components/ui/notification-center.tsx",
    motionNote: "popover scale-in (shared Popover)",
    demo: demos.NotificationCenterDemo,
    props: [
      {
        name: "items",
        type: "NotificationItem[]",
        description: "Entries: { title, description?, date?, tag? }.",
      },
      { name: "title", type: "string", default: '"Notifications"', description: "Header text." },
      {
        name: "unread",
        type: "boolean",
        default: "false",
        description: "Show an unread dot on the bell trigger.",
      },
      { name: "trigger", type: "ReactNode", description: "Replace the default bell trigger." },
    ],
  },
  {
    slug: "combobox",
    title: "Combobox",
    category: "Primitives",
    description: "Search and select one option with Combobox or toggle several with MultiCombobox.",
    sourcePath: "src/components/ui/combobox.tsx",
    motionNote: "Uses Kineto’s animated Popover.",
    demo: demos.ComboboxDemo,
    props: [
      {
        name: "options",
        type: "readonly ComboboxOption[]",
        description:
          "Options with unique values, labels, optional search keywords, and a disabled state.",
      },
      {
        name: "value",
        type: "string | null (Combobox), readonly string[] (MultiCombobox)",
        description: "Controlled selection.",
      },
      {
        name: "onValueChange",
        type: "(value) => void",
        description: "Receives the selected value or the updated list.",
      },
      { name: "disabled", type: "boolean", description: "Disables the picker." },
      {
        name: "placeholder",
        type: "string",
        description: "Trigger text when the selection is empty.",
      },
      {
        name: "searchPlaceholder",
        type: "string",
        description: "Search input placeholder and accessible name.",
      },
      {
        name: "emptyMessage",
        type: "string",
        description: "Message shown when the search has no matches.",
      },
    ],
  },
  {
    slug: "select",
    title: "Select",
    category: "Primitives",
    description: "Radix select with an animated, popper-positioned panel.",
    sourcePath: "src/components/ui/select.tsx",
    motionNote: "inner panel scale/opacity on tween.quick from transform origin",
    demo: demos.SelectDemo,
    props: [
      {
        name: "value / defaultValue",
        type: "string",
        description: "Controlled or uncontrolled selection.",
      },
      {
        name: "onValueChange",
        type: "(value: string) => void",
        description: "Fires on selection.",
      },
    ],
  },
  {
    slug: "dropdown-menu",
    title: "Dropdown Menu",
    category: "Primitives",
    description: "Radix dropdown menu with items, labels, separators, and an animated panel.",
    sourcePath: "src/components/ui/dropdown-menu.tsx",
    motionNote: "inner panel scale/opacity on tween.quick from transform origin",
    demo: demos.DropdownMenuDemo,
    props: [
      {
        name: "align",
        type: '"start" | "center" | "end"',
        default: '"center"',
        description: "Content alignment (Radix prop).",
      },
    ],
  },
  {
    slug: "context-menu",
    title: "Context Menu",
    category: "Primitives",
    description:
      "Right-click menu with the same item primitives as Dropdown Menu, animated from the pointer.",
    sourcePath: "src/components/ui/context-menu.tsx",
    motionNote: "inner panel scale/opacity on tween.quick from transform origin",
    demo: demos.ContextMenuDemo,
    props: [
      {
        name: "ContextMenu*",
        type: "components",
        description: "Trigger, Content, Item, CheckboxItem, RadioItem, Label, Separator, Sub*.",
      },
    ],
  },
  {
    slug: "menubar",
    title: "Menubar",
    category: "Primitives",
    description: "Desktop-style menu bar with File/Edit-style menus and animated panels.",
    sourcePath: "src/components/ui/menubar.tsx",
    motionNote: "inner panel scale/opacity on tween.quick from transform origin",
    demo: demos.MenubarDemo,
    props: [
      {
        name: "Menubar*",
        type: "components",
        description: "Menu, Trigger, Content, Item, CheckboxItem, RadioItem, Sub*.",
      },
    ],
  },
  {
    slug: "navigation-menu",
    title: "Navigation Menu",
    category: "Primitives",
    description: "Accessible site nav with dropdown panels that share a sliding viewport.",
    sourcePath: "src/components/ui/navigation-menu.tsx",
    motionNote: "content fade/slide on tween.quick; viewport sized by Radix",
    demo: demos.NavigationMenuDemo,
    props: [
      {
        name: "NavigationMenu*",
        type: "components",
        description: "List, Item, Trigger, Content, Link, Indicator, Viewport.",
      },
      {
        name: "navigationMenuTriggerStyle",
        type: "cva",
        description: "Shared trigger/link styles for top-level items.",
      },
    ],
  },
  {
    slug: "hover-card",
    title: "Hover Card",
    category: "Primitives",
    description: "Card that appears on hover — ideal for previews and profile chips.",
    sourcePath: "src/components/ui/hover-card.tsx",
    motionNote: "scale/opacity on tween.quick from transform origin",
    demo: demos.HoverCardDemo,
    props: [
      {
        name: "openDelay / closeDelay",
        type: "number",
        description: "Hover open/close delays (Radix).",
      },
      {
        name: "align / sideOffset",
        type: "Radix props",
        description: "Placement relative to the trigger.",
      },
    ],
  },
  {
    slug: "collapsible",
    title: "Collapsible",
    category: "Primitives",
    description:
      "Single-section expand/collapse with Motion-driven height — Accordion's lighter cousin.",
    sourcePath: "src/components/ui/collapsible.tsx",
    motionNote: "height + opacity on tween.quick (respects reduced motion)",
    demo: demos.CollapsibleDemo,
    props: [
      {
        name: "open / defaultOpen",
        type: "boolean",
        description: "Controlled or uncontrolled open state.",
      },
      {
        name: "onOpenChange",
        type: "(open: boolean) => void",
        description: "Fires when the section toggles.",
      },
    ],
  },
  {
    slug: "aspect-ratio",
    title: "Aspect Ratio",
    category: "Primitives",
    description: "Locks children to a fixed aspect ratio (e.g. 16/9 media embeds).",
    sourcePath: "src/components/ui/aspect-ratio.tsx",
    motionNote: "none — layout primitive",
    demo: demos.AspectRatioDemo,
    props: [
      { name: "ratio", type: "number", default: "1", description: "Width ÷ height (e.g. 16/9)." },
    ],
  },
  {
    slug: "resizable",
    title: "Resizable",
    category: "Primitives",
    description: "Split panes with a draggable handle — built on react-resizable-panels.",
    sourcePath: "src/components/ui/resizable.tsx",
    motionNote: "none — pointer-driven layout",
    demo: demos.ResizableDemo,
    props: [
      {
        name: "direction",
        type: '"horizontal" | "vertical"',
        description: "PanelGroup orientation.",
      },
      {
        name: "withHandle",
        type: "boolean",
        default: "false",
        description: "Show a grip affordance on ResizableHandle.",
      },
    ],
  },
  {
    slug: "form",
    title: "Form",
    category: "Primitives",
    description:
      "Build and validate forms with React Hook Form. Import useForm, useFormContext, useController, useWatch, useFormState, and useFieldArray from kineto/form.",
    sourcePath: "src/components/ui/form.tsx",
    motionNote: "none — validation plumbing",
    demo: demos.FormDemo,
    props: [
      { name: "Form", type: "FormProvider", description: "Spread useForm() return onto Form." },
      { name: "FormField", type: "Controller", description: "Wires a named field into RHF." },
      {
        name: "FormMessage",
        type: "component",
        description: "Renders the field error or children.",
      },
    ],
  },
  {
    slug: "toggle",
    title: "Toggle",
    category: "Primitives",
    description: "A button with a persistent pressed state.",
    sourcePath: "src/components/ui/toggle.tsx",
    motionNote: "Color transition on hover and press.",
    demo: demos.ToggleDemo,
    props: [
      { name: "pressed", type: "boolean", description: "Controlled pressed state." },
      {
        name: "defaultPressed",
        type: "boolean",
        description: "Initial uncontrolled pressed state.",
      },
      {
        name: "onPressedChange",
        type: "(pressed: boolean) => void",
        description: "Receives the new pressed state.",
      },
    ],
  },
  {
    slug: "toggle-group",
    title: "Toggle Group",
    category: "Primitives",
    description:
      "A set of toggle buttons with single or multiple selection and arrow-key navigation.",
    sourcePath: "src/components/ui/toggle-group.tsx",
    motionNote: "Uses the Toggle color transition.",
    demo: demos.ToggleGroupDemo,
    props: [
      { name: "type", type: '"single" | "multiple"', description: "Selection mode." },
      {
        name: "value",
        type: "string | string[]",
        description:
          "Controlled selection. Use a string in single mode and an array in multiple mode.",
      },
      {
        name: "onValueChange",
        type: "(value) => void",
        description: "Receives the updated selection.",
      },
    ],
  },
  {
    slug: "progress",
    title: "Progress",
    category: "Primitives",
    description: "Progress bar that fills on scroll-into-view, with an optional striped indicator.",
    sourcePath: "src/components/ui/progress.tsx",
    motionNote: "width fill on tween.draw via whileInView",
    demo: demos.ProgressDemo,
    props: [
      { name: "value", type: "number", default: "0", description: "0–100." },
      {
        name: "striped",
        type: "boolean",
        default: "false",
        description: "Add a diagonal striped texture.",
      },
      {
        name: "indicatorClassName",
        type: "string",
        description: "Class for the filled bar (e.g. a status color).",
      },
    ],
  },
  {
    slug: "segmented-control",
    title: "Segmented Control",
    category: "Primitives",
    description: "Pill toggle where the active background glides between options via a layoutId.",
    sourcePath: "src/components/ui/segmented-control.tsx",
    motionNote: "layoutId indicator on spring.snappy",
    demo: demos.SegmentedControlDemo,
    props: [
      {
        name: "options",
        type: "{ label: ReactNode; value: string }[]",
        description: "Segments to render.",
      },
      {
        name: "value / defaultValue",
        type: "string",
        description: "Controlled or uncontrolled active segment.",
      },
      {
        name: "size",
        type: '"sm" | "default"',
        default: '"default"',
        description: "Control sizing.",
      },
    ],
  },
  {
    slug: "skeleton",
    title: "Skeleton",
    category: "Primitives",
    description: "Loading placeholder with a Motion shimmer that stops under reduced motion.",
    sourcePath: "src/components/ui/skeleton.tsx",
    motionNote: "infinite gradient sweep; halts via reduced motion",
    demo: demos.SkeletonDemo,
    props: [
      {
        name: "...props",
        type: "HTMLAttributes<div>",
        description: "Size it with className (h-/w-/rounded-).",
      },
    ],
  },
  {
    slug: "checkbox",
    title: "Checkbox",
    category: "Primitives",
    description: "Radix checkbox with a springy check, indeterminate state, and the brand fill.",
    sourcePath: "src/components/ui/checkbox.tsx",
    motionNote: "indicator scale-in on spring.bouncy",
    demo: demos.CheckboxDemo,
    props: [
      {
        name: "checked / defaultChecked",
        type: "boolean | 'indeterminate'",
        description: "Controlled or uncontrolled state.",
      },
      { name: "onCheckedChange", type: "(checked) => void", description: "Fires on toggle." },
    ],
  },
  {
    slug: "radio-group",
    title: "Radio Group",
    category: "Primitives",
    description: "Radix radio group with a springy selected dot.",
    sourcePath: "src/components/ui/radio-group.tsx",
    motionNote: "indicator scale-in on spring.bouncy",
    demo: demos.RadioGroupDemo,
    props: [
      {
        name: "value / defaultValue",
        type: "string",
        description: "Controlled or uncontrolled selection.",
      },
      { name: "onValueChange", type: "(value: string) => void", description: "Fires on change." },
    ],
  },
  {
    slug: "textarea",
    title: "Textarea",
    category: "Primitives",
    description: "Themed multi-line text input matching the Input styling.",
    sourcePath: "src/components/ui/textarea.tsx",
    motionNote: "none — focus handled by CSS ring",
    demo: demos.TextareaDemo,
    props: [
      {
        name: "...props",
        type: "TextareaHTMLAttributes",
        description: "All native textarea attributes forward.",
      },
    ],
  },
  {
    slug: "slider",
    title: "Slider",
    category: "Primitives",
    description:
      "Radix slider with brand range fill; supports single value and ranges (multiple thumbs).",
    sourcePath: "src/components/ui/slider.tsx",
    motionNote: "thumb hover scale via CSS transform",
    demo: demos.SliderDemo,
    props: [
      { name: "value / defaultValue", type: "number[]", description: "One entry per thumb." },
      { name: "min / max / step", type: "number", description: "Range configuration." },
    ],
  },
  {
    slug: "tag",
    title: "Tag",
    category: "Primitives",
    description: "Compact chip with color variants, an optional dot, and a removable close button.",
    sourcePath: "src/components/ui/tag.tsx",
    motionNote: "none (wrap in AnimatePresence for removal)",
    demo: demos.TagDemo,
    props: [
      {
        name: "variant",
        type: '"default" | "brand" | "success" | "warning" | "destructive"',
        default: '"default"',
        description: "Color.",
      },
      { name: "dot", type: "boolean", description: "Leading status dot." },
      { name: "onRemove", type: "() => void", description: "Renders a trailing close button." },
    ],
  },
  {
    slug: "button-group",
    title: "Button Group",
    category: "Primitives",
    description: "Visually joins a row of outline Buttons with shared borders and rounded ends.",
    sourcePath: "src/components/ui/button-group.tsx",
    motionNote: "none — inherits Button hover/tap presets",
    demo: demos.ButtonGroupDemo,
    props: [
      { name: "children", type: "Button[]", description: 'Pass Buttons (use variant="outline").' },
    ],
  },
  {
    slug: "featured-icon",
    title: "Featured Icon",
    category: "Primitives",
    description:
      "An icon in a tinted container — sizes, square/circle shapes, and semantic colors.",
    sourcePath: "src/components/ui/featured-icon.tsx",
    motionNote: "none",
    demo: demos.FeaturedIconDemo,
    props: [
      { name: "icon", type: "LucideIcon", description: "The icon to render." },
      {
        name: "variant",
        type: '"brand" | "gradient" | "gray" | "success" | "warning" | "destructive" | "outline"',
        default: '"brand"',
        description: "Color.",
      },
      {
        name: "size / shape",
        type: '"sm|md|lg" / "square|circle"',
        description: "Sizing and shape.",
      },
    ],
  },
  {
    slug: "gradient-text",
    title: "Gradient Text",
    category: "Primitives",
    description:
      "Display type filled with the theme's gradient ramp, optionally panning on a loop.",
    sourcePath: "src/components/ui/gradient-text.tsx",
    motionNote:
      "background-position pans one full period of a seamless ramp; static under reduced motion",
    demo: demos.GradientTextDemo,
    props: [
      {
        name: "animated",
        type: "boolean",
        default: "false",
        description: "Pan the ramp across the glyphs on a loop.",
      },
      { name: "duration", type: "number", default: "6", description: "Seconds for one full pass." },
    ],
  },
  {
    slug: "gradient-border",
    title: "Gradient Border",
    category: "Primitives",
    description: "A masked gradient hairline around any content, with an optional rotating sweep.",
    sourcePath: "src/components/ui/gradient-border.tsx",
    motionNote:
      "conic sweep rotates on a linear loop; falls back to a static ring under reduced motion",
    demo: demos.GradientBorderDemo,
    props: [
      {
        name: "tone",
        type: '"brand" | "neutral"',
        default: '"brand"',
        description: "Accent ramp or the fading neutral hairline.",
      },
      { name: "width", type: "number", default: "1", description: "Ring thickness in px." },
      {
        name: "animated",
        type: "boolean",
        default: "false",
        description: "Rotate a sweep around the ring.",
      },
      { name: "duration", type: "number", default: "6", description: "Seconds per revolution." },
    ],
  },
  {
    slug: "rating",
    title: "Rating",
    category: "Primitives",
    description: "Interactive star rating with hover preview and a springy active star.",
    sourcePath: "src/components/ui/rating.tsx",
    motionNote: "hover scale + tap on spring.snappy",
    demo: demos.RatingDemo,
    props: [
      {
        name: "value / defaultValue",
        type: "number",
        description: "Controlled or uncontrolled rating.",
      },
      { name: "max", type: "number", default: "5", description: "Number of stars." },
      { name: "readOnly", type: "boolean", description: "Display-only mode." },
    ],
  },
  {
    slug: "verification-code-input",
    title: "Verification Code Input",
    category: "Primitives",
    description:
      "One-time-code input with auto-advance, backspace, arrow keys, and paste distribution.",
    sourcePath: "src/components/ui/verification-code-input.tsx",
    motionNote: "none",
    demo: demos.VerificationCodeDemo,
    props: [
      { name: "length", type: "number", default: "6", description: "Number of cells." },
      {
        name: "value / onValueChange",
        type: "string / (v) => void",
        description: "Controlled value.",
      },
      {
        name: "onComplete",
        type: "(code: string) => void",
        description: "Fires when all cells filled.",
      },
    ],
  },
  {
    slug: "social-button",
    title: "Social Button",
    category: "Primitives",
    description: "OAuth buttons with brand marks for Google, Apple, GitHub, and X.",
    sourcePath: "src/components/ui/social-button.tsx",
    motionNote: "inherits Button hover/tap presets",
    demo: demos.SocialButtonDemo,
    props: [
      { name: "provider", type: '"google" | "apple" | "github" | "x"', description: "Brand." },
      { name: "label", type: "ReactNode", description: "Override the default label." },
    ],
  },
  {
    slug: "color-picker",
    title: "Color Picker",
    category: "Primitives",
    description:
      "Swatch palette in a popover, plus a native picker and hex input for custom colors.",
    sourcePath: "src/components/ui/color-picker.tsx",
    motionNote: "popover scale/opacity on tween.quick",
    demo: demos.ColorPickerDemo,
    props: [
      { name: "value / defaultValue", type: "string", description: "Hex color." },
      { name: "swatches", type: "string[]", description: "Preset palette." },
    ],
  },
  {
    slug: "alert-dialog",
    title: "Alert Dialog",
    category: "Application",
    description: "A modal confirmation with separate cancel and confirm actions.",
    sourcePath: "src/components/ui/alert-dialog.tsx",
    motionNote: "Fades in with tween.quick and respects reduced motion.",
    demo: demos.AlertDialogDemo,
    props: [
      { name: "open", type: "boolean", description: "Controlled open state." },
      { name: "defaultOpen", type: "boolean", description: "Initial uncontrolled open state." },
      {
        name: "onOpenChange",
        type: "(open: boolean) => void",
        description: "Receives changes to the open state.",
      },
      {
        name: "AlertDialogAction variant",
        type: '"default" | "destructive"',
        default: '"default"',
        description: "Appearance of the confirm button.",
      },
    ],
  },
  {
    slug: "dialog",
    title: "Dialog",
    category: "Primitives",
    description: "Radix dialog with a blurred animated overlay and a spring scale/fade panel.",
    sourcePath: "src/components/ui/dialog.tsx",
    motionNote: "overlay tween.quick fade + content spring.soft scale/fade",
    demo: demos.DialogDemo,
    props: [
      {
        name: "open / defaultOpen",
        type: "boolean",
        description: "Controlled or uncontrolled (Radix props).",
      },
      {
        name: "onOpenChange",
        type: "(open: boolean) => void",
        description: "Fires when open state changes.",
      },
    ],
  },
  {
    slug: "tabs",
    title: "Tabs",
    category: "Primitives",
    description: "Radix tabs with a shared active indicator that glides between triggers.",
    sourcePath: "src/components/ui/tabs.tsx",
    motionNote: "layoutId indicator on spring.snappy; content fade on tween.quick",
    demo: demos.TabsDemo,
    props: [
      {
        name: "value / defaultValue",
        type: "string",
        description: "Controlled or uncontrolled active tab.",
      },
      {
        name: "onValueChange",
        type: "(value: string) => void",
        description: "Fires when the active tab changes.",
      },
    ],
  },
  {
    slug: "accordion",
    title: "Accordion",
    category: "Primitives",
    description: "Radix accordion whose content reveals via a Motion height animation.",
    sourcePath: "src/components/ui/accordion.tsx",
    motionNote: "height/opacity on tween.quick; chevron rotate on spring.snappy",
    demo: demos.AccordionDemo,
    props: [
      {
        name: "type",
        type: '"single" | "multiple"',
        description: "Whether one or many items open (Radix).",
      },
      {
        name: "collapsible",
        type: "boolean",
        description: 'Allow closing the open item in "single" mode.',
      },
    ],
  },

  /* ---- Application ------------------------------------------------------------------------- */
  {
    slug: "alert",
    title: "Alert",
    category: "Application",
    description:
      "Inline message with semantic variants, an icon, and an optional dismiss that animates out.",
    sourcePath: "src/components/ui/alert.tsx",
    motionNote: "AnimatePresence enter/exit on tween.quick",
    demo: demos.AlertDemo,
    props: [
      {
        name: "variant",
        type: '"default" | "brand" | "success" | "warning" | "destructive"',
        default: '"default"',
        description: "Tone.",
      },
      { name: "title", type: "ReactNode", description: "Bold heading line." },
      {
        name: "icon",
        type: "LucideIcon | null",
        description: "Override or hide the leading icon.",
      },
      { name: "onClose", type: "() => void", description: "Show a dismiss button." },
    ],
  },
  {
    slug: "breadcrumbs",
    title: "Breadcrumbs",
    category: "Application",
    description:
      "Accessible breadcrumb trail with chevron separators and an optional leading icon.",
    sourcePath: "src/components/ui/breadcrumbs.tsx",
    motionNote: "none",
    demo: demos.BreadcrumbsDemo,
    props: [
      {
        name: "items",
        type: "{ label; href?; icon? }[]",
        description: "Trail items; the last is the current page.",
      },
    ],
  },
  {
    slug: "page-header",
    title: "Page Header",
    category: "Application",
    description:
      "App page heading with title, description, an actions slot, and an optional breadcrumb.",
    sourcePath: "src/components/ui/page-header.tsx",
    motionNote: "none",
    demo: demos.PageHeaderDemo,
    props: [
      { name: "title / description", type: "ReactNode", description: "Heading content." },
      { name: "actions", type: "ReactNode", description: "Trailing buttons." },
      { name: "breadcrumb", type: "ReactNode", description: "Rendered above the title." },
    ],
  },
  {
    slug: "progress-steps",
    title: "Progress Steps",
    category: "Application",
    description: "Horizontal or vertical stepper with complete / current / upcoming states.",
    sourcePath: "src/components/ui/progress-steps.tsx",
    motionNote: "completed check scale-in on spring.bouncy",
    demo: demos.ProgressStepsDemo,
    props: [
      { name: "steps", type: "{ title; description?; icon? }[]", description: "The steps." },
      { name: "current", type: "number", description: "Active step index (0-based)." },
      {
        name: "orientation",
        type: '"horizontal" | "vertical"',
        default: '"horizontal"',
        description: "Layout.",
      },
    ],
  },
  {
    slug: "pagination",
    title: "Pagination",
    category: "Application",
    description: "Numbered pagination with prev/next and smart ellipsis truncation.",
    sourcePath: "src/components/ui/pagination.tsx",
    motionNote: "none",
    demo: demos.PaginationDemo,
    props: [
      {
        name: "page / total",
        type: "number",
        description: "Current page (1-based) and page count.",
      },
      { name: "onPageChange", type: "(page: number) => void", description: "Fires on navigation." },
      {
        name: "siblingCount",
        type: "number",
        default: "1",
        description: "Pages shown either side of current.",
      },
    ],
  },
  {
    slug: "abstract-art",
    title: "Abstract Art",
    category: "Application",
    description: "Procedural artwork for hero panels, cards, and onboarding visuals.",
    sourcePath: "src/components/ui/abstract-art.tsx",
    motionNote: "Optional looping animation that respects reduced motion.",
    demo: AbstractArtDemo,
    props: [
      {
        name: "variant",
        type: "AbstractArtVariant",
        default: '"ribbon"',
        description: abstractArtVariants.join(", ") + ".",
      },
      {
        name: "animated",
        type: "boolean",
        default: "false",
        description: "Animate the artwork when the viewer allows motion.",
      },
      {
        name: "colors",
        type: "readonly [string, string]",
        default: '["#e1a4ff", "#6947f5"]',
        description: "Canvas-compatible CSS colors for the highlight and base.",
      },
      {
        name: "className",
        type: "string",
        description: "Set the artwork’s layout and aspect ratio.",
      },
      {
        name: "label",
        type: "string",
        description: "Accessible image label. Omit for decorative artwork.",
      },
    ],
  },
  {
    slug: "onboarding-splash",
    title: "Onboarding Splash",
    category: "Application",
    description:
      "A standalone welcome screen or a multi-screen tour that previews what an app can do.",
    sourcePath: "src/components/ui/onboarding-splash.tsx",
    motionNote: "Staggered entrance with reduced-motion support.",
    demo: OnboardingSplashDemo,
    props: [
      {
        name: "OnboardingFlow steps",
        type: "readonly [OnboardingStep, ...OnboardingStep[]]",
        description: "One or more screens with a title, optional description, and optional visual.",
      },
      {
        name: "OnboardingFlow onComplete",
        type: "() => void",
        description: "Runs when the final action is selected.",
      },
      {
        name: "OnboardingFlow onSkip",
        type: "() => void",
        description: "Adds a Skip action and handles it when selected.",
      },
      { name: "title", type: "ReactNode", description: "The welcome heading." },
      {
        name: "description",
        type: "ReactNode",
        description: "A short explanation of what happens next.",
      },
      { name: "visual", type: "ReactNode", description: "Optional illustration, icon, or logo." },
      {
        name: "primaryAction",
        type: "ReactNode",
        description: "The control that starts onboarding.",
      },
      {
        name: "secondaryAction",
        type: "ReactNode",
        description: "An optional alternative action, such as skipping setup.",
      },
      {
        name: "headingAs",
        type: '"h1" | "h2" | "h3" | "h4" | "h5" | "h6"',
        default: '"h1"',
        description: "Heading level for the surrounding page.",
      },
    ],
  },
  {
    slug: "empty-state",
    title: "Empty State",
    category: "Application",
    description: "Centered placeholder with a featured icon, title, description, and an action.",
    sourcePath: "src/components/ui/empty-state.tsx",
    motionNote: "staggerContainer + fadeUp on view",
    demo: demos.EmptyStateDemo,
    props: [
      { name: "icon", type: "LucideIcon", description: "Shown in a circular featured icon." },
      { name: "title / description", type: "ReactNode", description: "Copy." },
      { name: "action", type: "ReactNode", description: "e.g. a Button." },
    ],
  },
  {
    slug: "spinner",
    title: "Spinner",
    category: "Application",
    description: "Indeterminate loading spinner in three sizes, animated with Motion.",
    sourcePath: "src/components/ui/spinner.tsx",
    motionNote: "infinite linear rotate (status indicator)",
    demo: demos.SpinnerDemo,
    props: [
      { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Diameter." },
    ],
  },
  {
    slug: "toast",
    title: "Toast",
    category: "Application",
    description:
      "Provider-free toast system: render <Toaster /> once and call toast() from anywhere.",
    sourcePath: "src/components/ui/toast.tsx",
    motionNote: "spring enter/exit + layout reflow via AnimatePresence",
    demo: demos.ToastDemo,
    props: [
      {
        name: "toast(options)",
        type: "{ title?; description?; variant?; duration? }",
        description: "Imperative trigger.",
      },
      {
        name: "<Toaster position />",
        type: '"bottom-right" | "top-right" | "bottom-center"',
        description: "Mount once near the root.",
      },
    ],
  },
  {
    slug: "content-divider",
    title: "Content Divider",
    category: "Application",
    description: "A rule with an optional centered label (e.g. an “or” separator).",
    sourcePath: "src/components/ui/content-divider.tsx",
    motionNote: "none",
    demo: demos.ContentDividerDemo,
    props: [{ name: "children", type: "ReactNode", description: "Optional centered label." }],
  },

  {
    slug: "popover",
    title: "Popover",
    category: "Application",
    description: "Radix popover with an animated panel that scales from its trigger origin.",
    sourcePath: "src/components/ui/popover.tsx",
    motionNote: "scale/opacity on tween.quick from transform origin",
    demo: demos.PopoverDemo,
    props: [
      {
        name: "align / side",
        type: "Radix props",
        description: "Placement relative to the trigger.",
      },
      { name: "sideOffset", type: "number", default: "8", description: "Gap from trigger." },
    ],
  },
  {
    slug: "command",
    title: "Command Menu",
    category: "Application",
    description:
      "cmdk command palette with fuzzy search, groups, and shortcuts; also as a ⌘K dialog.",
    sourcePath: "src/components/ui/command.tsx",
    motionNote: "CommandDialog uses the Dialog spring; list filtering by cmdk",
    demo: demos.CommandDemo,
    props: [
      {
        name: "Command*",
        type: "components",
        description: "Input, List, Group, Item, Separator, Shortcut.",
      },
      {
        name: "CommandDialog",
        type: "{ open; onOpenChange }",
        description: "Wrap in the animated dialog for ⌘K.",
      },
    ],
  },
  {
    slug: "sheet",
    title: "Sheet",
    category: "Application",
    description: "An edge panel with a scrollable body for details, forms, and filters.",
    sourcePath: "src/components/ui/sheet.tsx",
    motionNote: "Slides in and out with spring.soft and respects reduced motion.",
    demo: demos.SheetDemo,
    props: [
      {
        name: "SheetContent side",
        type: '"right" | "left" | "top" | "bottom"',
        default: '"right"',
        description: "Edge the panel opens from.",
      },
      {
        name: "SheetBody",
        type: "component",
        description: "Scrollable region between the header and footer.",
      },
      { name: "open", type: "boolean", description: "Controlled open state." },
      {
        name: "onOpenChange",
        type: "(open: boolean) => void",
        description: "Receives changes to the open state.",
      },
    ],
  },
  {
    slug: "drawer",
    title: "Drawer",
    category: "Application",
    description: "An animated panel that slides in from any edge with a blurred overlay.",
    sourcePath: "src/components/ui/drawer.tsx",
    motionNote: "panel slide on spring.soft + overlay fade",
    demo: demos.DrawerDemo,
    props: [
      {
        name: "side",
        type: '"right" | "left" | "top" | "bottom"',
        default: '"right"',
        description: "Edge it slides from.",
      },
      {
        name: "open / onOpenChange",
        type: "boolean / fn",
        description: "Controlled or uncontrolled.",
      },
    ],
  },
  {
    slug: "calendar",
    title: "Calendar",
    category: "Application",
    description: "react-day-picker v9, themed to the tokens with single/range selection.",
    sourcePath: "src/components/ui/calendar.tsx",
    motionNote: "none (day-picker handles interaction)",
    demo: demos.CalendarDemo,
    props: [
      {
        name: "mode",
        type: '"single" | "range" | "multiple"',
        description: "Selection mode (day-picker prop).",
      },
      {
        name: "selected / onSelect",
        type: "Date | range / fn",
        description: "Controlled selection.",
      },
    ],
  },
  {
    slug: "date-picker",
    title: "Date Picker",
    category: "Application",
    description: "A button that opens the Calendar in a popover and shows the formatted date.",
    sourcePath: "src/components/ui/date-picker.tsx",
    motionNote: "popover scale/opacity on tween.quick",
    demo: demos.DatePickerDemo,
    props: [
      {
        name: "value / defaultValue",
        type: "Date",
        description: "Controlled or uncontrolled date.",
      },
      { name: "onValueChange", type: "(date?) => void", description: "Fires on selection." },
    ],
  },
  {
    slug: "file-type",
    title: "File Type",
    category: "Data Display",
    description:
      "A compact file icon with a format label. Use getFileType to read the format from a filename, path, URL, or common MIME type.",
    sourcePath: "src/components/ui/file-type.tsx",
    motionNote: "Static",
    demo: demos.FileTypeDemo,
    props: [
      {
        name: "type",
        type: "string",
        description: "An extension or category. Unknown extensions use a neutral file icon.",
      },
      { name: "label", type: "string", description: "Overrides the visible extension label." },
      {
        name: "size",
        type: '"mini" | "sm" | "md" | "lg" | "xl"',
        default: '"md"',
        description: "Icon size.",
      },
      {
        name: "variant",
        type: '"outline" | "light" | "solid" | "mono"',
        default: '"light"',
        description: "Surface treatment.",
      },
      {
        name: "glyph",
        type: "boolean",
        default: "false",
        description: "Shows the icon without its label.",
      },
    ],
  },
  {
    slug: "file-uploader",
    title: "File Uploader",
    category: "Application",
    description: "Drag-and-drop dropzone with click-to-browse and an animated file list.",
    sourcePath: "src/components/ui/file-uploader.tsx",
    motionNote: "file rows: layout + AnimatePresence on tween.quick",
    demo: demos.FileUploaderDemo,
    props: [
      { name: "multiple", type: "boolean", default: "true", description: "Accept multiple files." },
      { name: "accept", type: "string", description: "Input accept filter." },
      { name: "onFilesChange", type: "(files: File[]) => void", description: "Fires on change." },
    ],
  },
  {
    slug: "tree-view",
    title: "Tree View",
    category: "Application",
    description: "Recursive expand/collapse tree with Motion height reveal and rotating chevrons.",
    sourcePath: "src/components/ui/tree-view.tsx",
    motionNote: "branch height reveal on tween.quick; chevron rotate on spring.snappy",
    demo: demos.TreeViewDemo,
    props: [
      { name: "data", type: "{ id; label; icon?; children? }[]", description: "Tree nodes." },
      { name: "defaultExpanded", type: "string[]", description: "Node ids open initially." },
    ],
  },
  {
    slug: "carousel",
    title: "Carousel",
    category: "Application",
    description:
      "Embla-powered carousel with prev/next, dots, drag/swipe, and responsive item sizing.",
    sourcePath: "src/components/ui/carousel.tsx",
    motionNote: "physics-based scrolling via Embla; animated dots",
    demo: demos.CarouselDemo,
    props: [
      { name: "loop / align", type: "boolean / string", description: "Embla options." },
      {
        name: "Carousel*",
        type: "components",
        description: "Content, Item, Previous, Next, Dots.",
      },
    ],
  },

  /* ---- Data Display + Charts --------------------------------------------------------------- */
  {
    slug: "animated-number",
    title: "Animated Number",
    category: "Data Display",
    description: "Counts up to its value once scrolled into view; locale-formatted by default.",
    sourcePath: "src/components/ui/animated-number.tsx",
    motionNote: "count-up via animate() with tween.draw easing",
    demo: demos.AnimatedNumberDemo,
    props: [
      { name: "value", type: "number", description: "Target value." },
      {
        name: "format",
        type: "(value: number) => string",
        description: "Format the in-flight value.",
      },
      {
        name: "duration",
        type: "number",
        default: "1.1",
        description: "Seconds for the count-up.",
      },
    ],
  },
  {
    slug: "stat-card",
    title: "Stat Card",
    category: "Data Display",
    description:
      "KPI card with an icon chip, animated count-up value, and a trend badge. StatGrid staggers a row.",
    sourcePath: "src/components/application/stat-card.tsx",
    motionNote: "fadeUp via StatGrid stagger + AnimatedNumber count-up",
    demo: demos.StatCardDemo,
    props: [
      { name: "label / value", type: "string / number", description: "Metric name and value." },
      { name: "icon", type: "LucideIcon", description: "Icon shown in the tinted chip." },
      {
        name: "trend",
        type: "number",
        description: "Signed % — positive is up/green, negative down/red.",
      },
      { name: "prefix / suffix", type: "string", description: 'Wrap the value (e.g. "$", "%").' },
    ],
  },
  {
    slug: "area-chart",
    title: "Area Chart",
    category: "Charts",
    description:
      "Recharts 3 area chart with gradient fills, a themed tooltip, and a tremor-style data API.",
    sourcePath: "src/components/charts/area-chart.tsx",
    motionNote: "Recharts draw-in animation; disabled under reduced motion",
    demo: demos.AreaChartDemo,
    props: [
      { name: "data", type: "Record<string, string | number>[]", description: "Row objects." },
      { name: "index", type: "string", description: "Key used for the x-axis." },
      { name: "categories", type: "string[]", description: "Keys to plot as areas." },
      { name: "colors", type: "string[]", description: 'CSS var names, e.g. ["--chart-1"].' },
    ],
  },
  {
    slug: "line-chart",
    title: "Line Chart",
    category: "Charts",
    description: "Recharts 3 line chart with smooth curves, active dots, and a themed tooltip.",
    sourcePath: "src/components/charts/line-chart.tsx",
    motionNote: "Recharts draw-in animation; disabled under reduced motion",
    demo: demos.LineChartDemo,
    props: [
      { name: "data", type: "Record<string, string | number>[]", description: "Row objects." },
      { name: "index", type: "string", description: "Key used for the x-axis." },
      { name: "categories", type: "string[]", description: "Keys to plot as lines." },
      {
        name: "curved",
        type: "boolean",
        default: "true",
        description: "Monotone vs. straight segments.",
      },
    ],
  },
  {
    slug: "bar-chart",
    title: "Bar Chart",
    category: "Charts",
    description:
      "Recharts 3 bar chart with rounded bars, optional stacking, and a single-bar accent highlight.",
    sourcePath: "src/components/charts/bar-chart.tsx",
    motionNote: "Recharts grow animation; disabled under reduced motion",
    demo: demos.BarChartDemo,
    props: [
      {
        name: "data / index / categories",
        type: "—",
        description: "Same data API as the area chart.",
      },
      {
        name: "highlightIndex",
        type: "number",
        description: "Accent a single bar (one category).",
      },
      {
        name: "stacked",
        type: "boolean",
        default: "false",
        description: "Stack multiple categories.",
      },
    ],
  },
  {
    slug: "donut-chart",
    title: "Donut Chart",
    category: "Charts",
    description: "Recharts 3 donut (pie) with rounded segments, a center label, and a legend.",
    sourcePath: "src/components/charts/donut-chart.tsx",
    motionNote: "Recharts sweep animation; disabled under reduced motion",
    demo: demos.DonutChartDemo,
    props: [
      { name: "data", type: "{ name; value }[]", description: "Segments." },
      { name: "centerValue / centerLabel", type: "ReactNode", description: "Text in the hole." },
      { name: "size / thickness", type: "number", description: "Diameter and ring width in px." },
    ],
  },
  {
    slug: "toolbar",
    title: "Toolbar",
    category: "Application",
    description: "Groups buttons, links, and toggles with arrow-key navigation.",
    sourcePath: "src/components/ui/toolbar.tsx",
    motionNote: "Controls use Kineto’s button and toggle transitions.",
    demo: demos.ToolbarDemo,
    props: [
      {
        name: "orientation",
        type: '"horizontal" | "vertical"',
        default: '"horizontal"',
        description: "Sets layout and keyboard navigation direction.",
      },
      {
        name: "loop",
        type: "boolean",
        default: "true",
        description: "Wraps focus when arrow keys reach either end.",
      },
      {
        name: "aria-label",
        type: "string",
        description: "Names the toolbar for assistive technology.",
      },
    ],
  },
  {
    slug: "table",
    title: "Table",
    category: "Data Display",
    description: "Styled native table elements for presenting rows and columns.",
    sourcePath: "src/components/ui/table.tsx",
    motionNote: "Static table with animated Sheet and AlertDialog in the example.",
    demo: demos.TableDemo,
    props: [
      {
        name: "TableScroll",
        type: "component",
        description: "Optional wrapper for horizontal overflow.",
      },
      {
        name: "TableHead scope",
        type: '"row" | "col" | "rowgroup" | "colgroup"',
        description: "Associates a header with its cells.",
      },
      { name: "TableCaption", type: "component", description: "Provides a title for the table." },
    ],
  },
  {
    slug: "data-table",
    title: "Data Table",
    category: "Data Display",
    description:
      "TanStack Table–powered data grid with pagination, infinite loading, column reorder/pin/filter, row reorder, and row selection.",
    sourcePath: "src/components/application/data-table.tsx",
    motionNote: "rows fadeUp via stagger container (animate visible)",
    demo: demos.DataTableDemo,
    props: [
      {
        name: "columns",
        type: "DataTableColumn<T>[]",
        description:
          "Column defs — use cell/format for display, filter for per-column filter type.",
      },
      {
        name: "columns[].cell",
        type: "(row) => ReactNode",
        description: "Custom cell UI (wins over format).",
      },
      {
        name: "columns[].format",
        type: "(value, row) => ReactNode",
        description: "How the accessed value is displayed when cell is omitted.",
      },
      {
        name: "columns[].filter",
        type: "boolean | FilterConfig",
        description:
          "Per-column filter: text | select | number | boolean | custom (+ options/render).",
      },
      { name: "data", type: "T[]", description: "Rows to render." },
      {
        name: "getRowId",
        type: "(row, i) => string",
        description: "Stable row id (defaults to index).",
      },
      {
        name: "pagination",
        type: "boolean | PaginationOptions",
        description: "Client or manual page pagination.",
      },
      {
        name: "onPaginationChange",
        type: "OnChangeFn<PaginationState>",
        description: "Fired when page index/size changes (server sync).",
      },
      {
        name: "onNextPage / onPreviousPage",
        type: "(pageIndex) => void",
        description: "Fired when navigating via pagination controls.",
      },
      {
        name: "infinite",
        type: "InfiniteOptions",
        description: "IntersectionObserver load-more mode.",
      },
      {
        name: "enableRowSelection",
        type: "boolean",
        description: "Checkbox column + selection state.",
      },
      {
        name: "enableColumnOrdering",
        type: "boolean",
        description: "Drag headers to reorder columns.",
      },
      { name: "enableColumnPinning", type: "boolean", description: "Pin columns to start/end." },
      {
        name: "onPinColumn",
        type: "(id, position) => void",
        description: "Fired when a column is pinned/unpinned from the header menu.",
      },
      {
        name: "enableColumnFilters",
        type: "boolean",
        description: "Enable text filters on all columns (or set columns[].filter per column).",
      },
      {
        name: "onFilterOpenChange",
        type: "(id, open) => void",
        description: "Fired when a column filter UI is shown/hidden.",
      },
      {
        name: "onFilterApply",
        type: "(id, value) => void",
        description: "Fired when a filter value is committed.",
      },
      {
        name: "onFilterClear",
        type: "(id) => void",
        description: "Fired when a column filter is cleared.",
      },
      {
        name: "columnFilters / onColumnFiltersChange",
        type: "controlled state",
        description: "Controlled column filters for server-side persistence.",
      },
      {
        name: "manualFiltering / manualSorting",
        type: "boolean",
        description: "Skip client filter/sort models (server owns them).",
      },
      {
        name: "enableRowOrdering",
        type: "boolean",
        description: "Drag rows to reorder (needs onRowOrderChange).",
      },
      { name: "enableGlobalFilter", type: "boolean", description: "Toolbar search across rows." },
    ],
  },

  {
    slug: "logo-cloud",
    title: "Logo Cloud",
    category: "Application",
    description:
      "Social-proof strip of partner logos that reveal in sequence; grayscale until hover.",
    sourcePath: "src/components/application/logo-cloud.tsx",
    motionNote: "staggerContainer + fadeUp (whileInView)",
    demo: demos.LogoCloudDemo,
    fullBleed: true,
    props: [
      { name: "logos", type: "{ name; icon? }[]", description: "Logos to show." },
      { name: "title", type: "string", description: "Optional caption." },
    ],
  },
  {
    slug: "sidebar",
    title: "Sidebar",
    category: "Application",
    description:
      "Collapsible nav with sections, active indicator, optional brand and footer slots.",
    sourcePath: "src/components/application/sidebar.tsx",
    motionNote: "layoutId active pill on spring.snappy",
    demo: demos.SidebarDemo,
    props: [
      {
        name: "sections",
        type: "SidebarSection[]",
        description: "Grouped nav items (label, icon, value).",
      },
      {
        name: "activeValue / defaultActiveValue",
        type: "string",
        description: "Controlled or uncontrolled active item.",
      },
      {
        name: "onActiveChange",
        type: "(value: string) => void",
        description: "Fired when the active item changes.",
      },
      {
        name: "brand / footer",
        type: "ReactNode",
        description: "Optional header and footer slots.",
      },
    ],
  },
  {
    slug: "dashboard-showcase",
    title: "Dashboard Showcase",
    category: "Application",
    description:
      "Composed dashboard demo — sidebar, KPI cards, charts, and a deals table in one frame.",
    sourcePath: "src/components/application/dashboard-showcase.tsx",
    motionNote: "fadeUp on the shell; children own their motion",
    demo: demos.DashboardShowcaseDemo,
    fullBleed: true,
    props: [{ name: "className", type: "string", description: "Optional shell class overrides." }],
  },
  {
    slug: "chart-tooltip",
    title: "Chart Tooltip",
    category: "Charts",
    description:
      "Themed Recharts tooltip — pass as Tooltip content. Used by area/bar/line/donut charts.",
    sourcePath: "src/components/charts/chart-tooltip.tsx",
    motionNote: "none — presentational",
    demo: demos.ChartTooltipDemo,
    props: [
      {
        name: "active / payload / label",
        type: "Recharts props",
        description: "Forwarded from Recharts Tooltip.",
      },
      {
        name: "valueFormat",
        type: "(value: number) => string",
        description: "Format numeric payload values.",
      },
    ],
  },
];

export function getEntry(slug: string): RegistryEntry | undefined {
  return registry.find((entry) => entry.slug === slug);
}

export const categories: RegistryCategory[] = [
  "Primitives",
  "Application",
  "Data Display",
  "Charts",
];

export function entriesByCategory(category: RegistryCategory): RegistryEntry[] {
  return registry
    .filter((entry) => entry.category === category)
    .sort((a, b) => a.title.localeCompare(b.title));
}
