/* -------------------------------------------------------------------------------------------------
 * kineto — public package surface
 * Re-exports every component and helper consumers can `import { ... } from "kineto"`.
 * Subpath imports also work (`import { Button } from "kineto/button"`) — those resolve to the
 * per-component dist file built by tsup, which is what bundlers tree-shake against.
 *
 * Anything documentation-site-specific (registry, source loaders, Shiki highlighter, the docs
 * sidebar / providers / theme toggle) is intentionally NOT re-exported here.
 * ----------------------------------------------------------------------------------------------- */

// ── helpers ────────────────────────────────────────────────────────────────
export { cn } from "./lib/cn";
export { tokens } from "./lib/tokens";
export { useReducedMotion } from "./lib/use-reduced-motion";
export { gapClass, spacerXClass, spacerYClass, type Gap } from "./lib/gap";
export {
  formatRelativeTime,
  formatAbsoluteTime,
  formatAbsoluteDate,
  relativeUpdateInterval,
  type TimeInput,
} from "./lib/format-time";
export {
  spring,
  tween,
  fadeIn,
  fadeUp,
  scaleIn,
  slideInLeft,
  slideInRight,
  blurIn,
  staggerContainer,
  staggerItem,
  interaction,
  viewportOnce,
} from "./lib/motion-presets";

// ── primitives ─────────────────────────────────────────────────────────────
export * from "./components/ui/abstract-art";
export * from "./components/ui/accordion";
export * from "./components/ui/alert-dialog";
export * from "./components/ui/alert";
export * from "./components/ui/animated-number";
export * from "./components/ui/aspect-ratio";
export * from "./components/ui/avatar";
export * from "./components/ui/badge";
export * from "./components/ui/bento-grid";
export * from "./components/ui/breadcrumbs";
export * from "./components/ui/button";
export * from "./components/ui/button-group";
export * from "./components/ui/calendar";
export * from "./components/ui/card";
export * from "./components/ui/carousel";
export * from "./components/ui/checkbox";
export * from "./components/ui/code-block";
export * from "./components/ui/collapsible";
export * from "./components/ui/color-picker";
export * from "./components/ui/combobox";
export * from "./components/ui/command";
export * from "./components/ui/confetti";
export * from "./components/ui/container";
export * from "./components/ui/content-divider";
export * from "./components/ui/context-menu";
export * from "./components/ui/copy-button";
export * from "./components/ui/date-picker";
export * from "./components/ui/dialog";
export * from "./components/ui/dock";
export * from "./components/ui/drawer";
export * from "./components/ui/dropdown-menu";
export * from "./components/ui/empty-state";
export * from "./components/ui/featured-icon";
export * from "./components/ui/field";
export * from "./components/ui/file-type";
export * from "./components/ui/file-uploader";
export * from "./components/ui/flex";
export * from "./components/ui/form";
export * from "./components/ui/gradient-border";
export * from "./components/ui/gradient-text";
export * from "./components/ui/grid";
export * from "./components/ui/hover-card";
export * from "./components/ui/inline-edit";
export * from "./components/ui/input-group";
export * from "./components/ui/input";
export * from "./components/ui/kbd";
export * from "./components/ui/label";
export * from "./components/ui/masonry";
export * from "./components/ui/menubar";
export * from "./components/ui/navigation-menu";
export * from "./components/ui/notification-center";
export * from "./components/ui/onboarding-splash";
export * from "./components/ui/page-header";
export * from "./components/ui/pagination";
export * from "./components/ui/popover";
export * from "./components/ui/progress";
export * from "./components/ui/progress-steps";
export * from "./components/ui/radio-group";
export * from "./components/ui/rating";
export * from "./components/ui/relative-time";
export * from "./components/ui/resizable";
export * from "./components/ui/scroll-area";
export * from "./components/ui/segmented-control";
export * from "./components/ui/select";
export * from "./components/ui/separator";
export * from "./components/ui/sheet";
export * from "./components/ui/skeleton";
export * from "./components/ui/slider";
export * from "./components/ui/social-button";
export * from "./components/ui/spacer";
export * from "./components/ui/stack";
export * from "./components/ui/spinner";
export * from "./components/ui/status-dot";
export * from "./components/ui/switch";
export * from "./components/ui/tabs";
export * from "./components/ui/tag";
export * from "./components/ui/textarea";
export * from "./components/ui/theme-switcher";
export * from "./components/ui/toast";
export * from "./components/ui/toggle";
export * from "./components/ui/toggle-group";
export * from "./components/ui/table";
export * from "./components/ui/toolbar";
export * from "./components/ui/tooltip";
export * from "./components/ui/tree-view";
export * from "./components/ui/truncate";
export * from "./components/ui/typography";
export * from "./components/ui/verification-code-input";

// ── marketing blocks ───────────────────────────────────────────────────────
export * from "./components/application/logo-cloud";

// ── data display ───────────────────────────────────────────────────────────
export * from "./components/charts/area-chart";
export * from "./components/charts/bar-chart";
export * from "./components/charts/chart-tooltip";
export * from "./components/application/dashboard-showcase";
export * from "./components/application/data-table";
export * from "./components/charts/donut-chart";
export * from "./components/charts/line-chart";
export * from "./components/application/sidebar";
export * from "./components/application/stat-card";
