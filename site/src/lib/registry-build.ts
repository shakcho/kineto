/* -------------------------------------------------------------------------------------------------
 * kineto — shadcn-CLI registry builder (pure, server-only)
 *
 * Turns the library's real component source (read via getSource) + the docs `registry` metadata
 * into shadcn-spec registry-item JSON, so a consumer can run:
 *
 *   npx shadcn@latest add https://<site>/r/button.json
 *
 * and get `button.tsx` + its internal deps (cn, motion-presets) written into their own project,
 * with npm deps auto-installed. This is the SECOND distribution channel — purely additive to the
 * existing `npm i kineto` library path (tsup/dist, untouched).
 *
 * Dependency classification is derived from the source itself, so it never drifts:
 *   - `@/components/<dir>/<name>` / `@/lib/<name>` imports → `registryDependencies` (other items)
 *   - bare specifiers matching the library's package.json deps/peers → npm `dependencies`
 * ----------------------------------------------------------------------------------------------- */

import { promises as fs } from "node:fs";
import path from "node:path";

import { registry, type RegistryEntry } from "@/lib/registry";
import { getSource } from "@/lib/get-source";

const repoRoot = path.join(process.cwd(), "..");

export type ShadcnItemType =
  | "registry:ui"
  | "registry:block"
  | "registry:component"
  | "registry:lib"
  | "registry:hook"
  | "registry:file"
  | "registry:style";

export interface ShadcnFile {
  path: string;
  content: string;
  type: ShadcnItemType;
  target: string;
}

export interface ShadcnRegistryItem {
  $schema: string;
  name: string;
  type: ShadcnItemType;
  title?: string;
  description?: string;
  dependencies?: string[];
  registryDependencies?: string[];
  files: ShadcnFile[];
  cssVars?: { light?: Record<string, string>; dark?: Record<string, string> };
}

const ITEM_SCHEMA = "https://ui.shadcn.com/schema/registry-item.json";
const REGISTRY_SCHEMA = "https://ui.shadcn.com/schema/registry.json";

/* The three shippable helpers from `src/lib`. They aren't in the docs `registry` (that's only
 * showcased components), but components import them, so they must be installable registry items. */
export const LIB_ITEMS = [
  {
    name: "cn",
    sourcePath: "src/lib/cn.ts",
    type: "registry:lib" as const,
    target: "lib/cn.ts",
    title: "cn",
    description: "clsx + tailwind-merge class combiner used by every kineto component.",
  },
  {
    name: "gap",
    sourcePath: "src/lib/gap.ts",
    type: "registry:lib" as const,
    target: "lib/gap.ts",
    title: "Gap scale",
    description: "The shared spacing scale (gap/spacer tokens) used by Stack, Flex, Grid, and Spacer.",
  },
  {
    name: "format-time",
    sourcePath: "src/lib/format-time.ts",
    type: "registry:lib" as const,
    target: "lib/format-time.ts",
    title: "Time formatting",
    description: "Shared relative/absolute time formatters used by RelativeTime — consistent everywhere.",
  },
  {
    name: "motion-presets",
    sourcePath: "src/lib/motion-presets.ts",
    type: "registry:lib" as const,
    target: "lib/motion-presets.ts",
    title: "Motion presets",
    description: "Shared spring/tween curves and animation variants — kineto's motion vocabulary.",
  },
  {
    name: "use-reduced-motion",
    sourcePath: "src/lib/use-reduced-motion.ts",
    type: "registry:hook" as const,
    target: "lib/use-reduced-motion.ts",
    title: "useReducedMotion",
    description: "Hook that respects the user's prefers-reduced-motion setting.",
  },
];

const LIB_NAMES = new Set(LIB_ITEMS.map((i) => i.name));
const REGISTRY_SLUGS = new Set(registry.map((e) => e.slug));

/** Map a repo `sourcePath` to the shadcn install `target` + file `type`. */
function fileTargetAndType(sourcePath: string): { target: string; type: ShadcnItemType } {
  // src/components/ui/button.tsx → components/ui/button.tsx
  const m = sourcePath.match(/^src\/components\/(ui|application|charts)\/(.+)$/);
  if (m) {
    const [, dir, rest] = m;
    const type: ShadcnItemType = dir === "ui" ? "registry:ui" : "registry:component";
    return { target: `components/${dir}/${rest}`, type };
  }
  const lib = LIB_ITEMS.find((i) => i.sourcePath === sourcePath);
  if (lib) return { target: lib.target, type: lib.type };
  return { target: sourcePath.replace(/^src\//, ""), type: "registry:component" };
}

/** Bare specifier → npm package name. `motion/react`→`motion`, `@radix-ui/react-x`→`@radix-ui/react-x`. */
function packageName(spec: string): string {
  const parts = spec.split("/");
  const scope = parts[0]!;
  if (scope.startsWith("@")) {
    return parts[1] ? `${scope}/${parts[1]}` : scope;
  }
  return scope;
}

let npmPackagesCache: Set<string> | null = null;
/** Library deps + peers (minus react/react-dom, which shadcn assumes present). */
async function npmPackages(): Promise<Set<string>> {
  if (npmPackagesCache) return npmPackagesCache;
  const raw = await fs.readFile(path.join(repoRoot, "package.json"), "utf8");
  const pkg = JSON.parse(raw) as {
    dependencies?: Record<string, string>;
    peerDependencies?: Record<string, string>;
  };
  const set = new Set<string>([
    ...Object.keys(pkg.dependencies ?? {}),
    ...Object.keys(pkg.peerDependencies ?? {}),
  ]);
  set.delete("react");
  set.delete("react-dom");
  npmPackagesCache = set;
  return set;
}

/** Pull every `from "..."` / `import "..."` specifier out of a source file. */
function importSpecifiers(source: string): string[] {
  const out: string[] = [];
  const re = /(?:from|import)\s+["']([^"']+)["']/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(source))) out.push(m[1]!);
  return out;
}

/** Classify a file's imports into npm `dependencies` + internal `registryDependencies` URLs. */
async function classify(
  source: string,
  baseUrl: string,
): Promise<{ dependencies: string[]; registryDependencies: string[] }> {
  const npm = await npmPackages();
  const deps = new Set<string>();
  const reg = new Set<string>();

  for (const spec of importSpecifiers(source)) {
    if (spec.startsWith("@/")) {
      // @/components/<dir>/<name> or @/lib/<name> → registry item <name>
      const m = spec.match(/^@\/(?:components\/[^/]+|lib)\/([a-z0-9-]+)$/);
      if (m) {
        const name = m[1]!;
        if (REGISTRY_SLUGS.has(name) || LIB_NAMES.has(name)) {
          reg.add(`${baseUrl}/r/${name}.json`);
        }
      }
      continue;
    }
    const pkg = packageName(spec);
    if (npm.has(pkg)) deps.add(pkg);
  }

  return {
    dependencies: [...deps].sort(),
    registryDependencies: [...reg].sort(),
  };
}

/** Build the registry-item JSON for one showcased component. */
export async function buildComponentItem(
  entry: RegistryEntry,
  baseUrl: string,
): Promise<ShadcnRegistryItem> {
  const source = await getSource(entry.sourcePath);
  const { target, type } = fileTargetAndType(entry.sourcePath);
  const { dependencies, registryDependencies } = await classify(source, baseUrl);

  return {
    $schema: ITEM_SCHEMA,
    name: entry.slug,
    type,
    title: entry.title,
    description: entry.description,
    ...(dependencies.length ? { dependencies } : {}),
    ...(registryDependencies.length ? { registryDependencies } : {}),
    files: [{ path: entry.sourcePath.replace(/^src\//, ""), content: source, type, target }],
  };
}

/** Build the registry-item JSON for one `src/lib` helper. */
export async function buildLibItem(
  name: string,
  baseUrl: string,
): Promise<ShadcnRegistryItem | null> {
  const item = LIB_ITEMS.find((i) => i.name === name);
  if (!item) return null;
  const source = await getSource(item.sourcePath);
  const { dependencies, registryDependencies } = await classify(source, baseUrl);
  return {
    $schema: ITEM_SCHEMA,
    name: item.name,
    type: item.type,
    title: item.title,
    description: item.description,
    ...(dependencies.length ? { dependencies } : {}),
    ...(registryDependencies.length ? { registryDependencies } : {}),
    files: [
      {
        path: item.sourcePath.replace(/^src\//, ""),
        content: source,
        type: item.type,
        target: item.target,
      },
    ],
  };
}

/** Extract the `--name: value;` pairs inside the first `<selector> { ... }` block of a stylesheet. */
function cssVarsFromBlock(css: string, selector: string): Record<string, string> {
  const start = css.indexOf(`${selector} {`);
  if (start === -1) return {};
  const open = css.indexOf("{", start);
  const close = css.indexOf("}", open);
  if (open === -1 || close === -1) return {};
  const body = css.slice(open + 1, close);
  const vars: Record<string, string> = {};
  const re = /--([a-z0-9-]+)\s*:\s*([^;]+);/gi;
  let m: RegExpExecArray | null;
  // Collapse whitespace: the gradient tokens are authored across several lines for readability,
  // and shadcn writes these values back out verbatim.
  while ((m = re.exec(body))) vars[m[1]!] = m[2]!.trim().replace(/\s+/g, " ");
  return vars;
}

/**
 * Theme item built from the library's `src/styles/kineto.css`. Ships the color/radius/shadow tokens
 * as shadcn `cssVars` (light from `:root`, dark from `.dark`) so installed components render with
 * kineto's palette. The full atmospheric layer (@theme font maps, bg-dots/grid/grain utilities) is
 * available via `@import "kineto/theme.css"` — documented in the README.
 */
export async function buildThemeItem(): Promise<ShadcnRegistryItem> {
  const css = await fs.readFile(path.join(repoRoot, "src/styles/kineto.css"), "utf8");
  return {
    $schema: ITEM_SCHEMA,
    name: "kineto-theme",
    type: "registry:style",
    title: "kineto theme",
    description: "kineto design tokens — colors, radius, shadows (light + dark).",
    files: [],
    cssVars: {
      light: cssVarsFromBlock(css, ":root"),
      dark: cssVarsFromBlock(css, ".dark"),
    },
  };
}

/** The registry index served at /r/registry.json (discovery; the CLI fetches per-item URLs). */
export function buildRegistryIndex(baseUrl: string) {
  const items = [
    { name: "kineto-theme", type: "registry:style", title: "kineto theme" },
    ...LIB_ITEMS.map((i) => ({ name: i.name, type: i.type, title: i.title })),
    ...registry.map((e) => ({
      name: e.slug,
      type: fileTargetAndType(e.sourcePath).type,
      title: e.title,
      description: e.description,
    })),
  ];
  return {
    $schema: REGISTRY_SCHEMA,
    name: "kineto",
    homepage: baseUrl,
    items,
  };
}

/** Every file name the /r/[file] route should statically generate. */
export function allRegistryFiles(): string[] {
  return [
    "registry.json",
    "kineto-theme.json",
    ...LIB_ITEMS.map((i) => `${i.name}.json`),
    ...registry.map((e) => `${e.slug}.json`),
  ];
}

/* -------------------------------------------------------------------------------------------------
 * Public export names for one component file, in source order.
 *
 * Feeds the docs "npm" install tab, which used to print a `/* ... *\/` placeholder instead of the
 * names you would actually import. Components declare exports two ways — a trailing
 * `export { A, B }` block (72 files) or inline `export const` / `export function` (13 files, mostly
 * charts and the composite application blocks) — so both are collected and ordered by position.
 *
 * Values only: `export type` / `export interface` and `export { type X }` are filtered out, since
 * the snippet is a runtime import. Re-exports (`export { x } from "./y"`) are skipped too — no
 * component uses them today, and they would name something this file does not define.
 * ----------------------------------------------------------------------------------------------- */
export function exportNames(source: string): string[] {
  const found: { name: string; pos: number }[] = [];

  // `export { Accordion, AccordionItem as Item, type Gap }` — but not `export { x } from "./y"`
  for (const m of source.matchAll(/export\s*\{([^}]*)\}\s*(?!from)/g)) {
    for (const part of m[1]!.split(",")) {
      const spec = part.trim();
      if (!spec || /^type\s/.test(spec)) continue;
      const name = spec.split(/\s+as\s+/).pop()!.trim();
      if (/^[A-Za-z_$][\w$]*$/.test(name)) found.push({ name, pos: m.index! });
    }
  }

  // `export const Foo = ...` / `export function Foo(...)`
  for (const m of source.matchAll(/export\s+(?:const|function)\s+([A-Za-z_$][\w$]*)/g)) {
    found.push({ name: m[1]!, pos: m.index! });
  }

  found.sort((a, b) => a.pos - b.pos);
  return [...new Set(found.map((f) => f.name))];
}
