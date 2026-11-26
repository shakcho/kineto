import { readdir } from "node:fs/promises";
import { basename, extname, join } from "node:path";
import { defineConfig, type Options } from "tsup";

/* -------------------------------------------------------------------------------------------------
 * kineto — library build
 *
 * Strategy:
 *  - ONE entry per component file. Per-component entries are declared as an OBJECT map
 *    (slug → source), not a glob array. This is critical: tsup switches to a Rollup-coordinated
 *    pipeline whenever it sees an array of entries, and Rollup strips top-level `"use client"`
 *    directives ("Module level directives cause errors when bundled" warning). Object-form keeps
 *    each entry on the pure-esbuild path, where each file's own directive survives intact. We
 *    re-discover the file list on every build via fs.
 *  - The root barrel (`import { Button } from "kineto"`) is NOT bundled. It is GENERATED as a
 *    re-export file over those per-component outputs by `scripts/finalize-dist.mjs`, which also
 *    copies the stylesheets. See that file for why bundling the barrel broke tree shaking.
 *  - ESM only. Modern bundlers and Next 13+ have moved to ESM; shipping CJS doubles build time
 *    and adds a "dual package hazard" footgun (two copies of module state if both formats load).
 *    Drop a `cjs` format here only if a consumer specifically asks.
 *  - All peers (React/Motion/Radix/Recharts/cmdk/embla/lucide/…) are EXTERNAL. The library ships
 *    ~zero bundled vendor code; consumers dedupe through their own node_modules.
 * ----------------------------------------------------------------------------------------------- */

async function entriesFromDir(dir: string, ext = ".tsx"): Promise<Record<string, string>> {
  const files = await readdir(dir);
  const map: Record<string, string> = {};
  for (const file of files) {
    if (extname(file) !== ext) continue;
    map[basename(file, ext)] = join(dir, file);
  }
  return map;
}

/* Flat slug → source map. Every component file gets a top-level slug (`button`, `stat-card`,
 * `area-chart`, …) so consumers import as `kineto/button`. We verified there are no slug
 * collisions across ui / application / charts — if one is ever introduced, this object
 * spread will silently drop the loser, so add a build-time guard in CI before we ship a 1.0. */
const perComponentEntries: Record<string, string> = {
  ...(await entriesFromDir("src/components/ui")),
  ...(await entriesFromDir("src/components/application")),
  ...(await entriesFromDir("src/components/charts")),
  cn: "src/lib/cn.ts",
  tokens: "src/lib/tokens.ts",
  gap: "src/lib/gap.ts",
  "format-time": "src/lib/format-time.ts",
  "motion-presets": "src/lib/motion-presets.ts",
  "use-reduced-motion": "src/lib/use-reduced-motion.ts",
};

const COMMON: Options = {
  format: ["esm"],
  // Point dts at the publishable-surface tsconfig so it doesn't trip on root-level `incremental`,
  // the Next plugin, or app-router types.
  dts: { resolve: false, compilerOptions: { incremental: false, tsBuildInfoFile: undefined } },
  tsconfig: "tsconfig.lib.json",
  sourcemap: true,
  clean: true,
  // NB: do NOT enable `treeshake` here — that switches tsup's output coordinator from esbuild to
  // Rollup, and Rollup strips top-level `"use client"` directives ("Module level directives cause
  // errors when bundled" warning). Esbuild's bundling already does basic dead-code elimination,
  // which is enough for a per-component library where each entry is one component file.
  splitting: false,            // per-entry self-contained files; no `chunk-XYZ.js` siblings
  target: "es2020",
  outDir: "dist",
  // External: everything the consumer is expected to have installed. We deliberately keep
  // `clsx` / `tailwind-merge` / `class-variance-authority` bundled — they're tiny and avoid
  // forcing consumers to install three extra packages.
  external: [
    "react",
    "react-dom",
    "react/jsx-runtime",
    "motion",
    "motion/react",
    "lucide-react",
    "recharts",
    "cmdk",
    "embla-carousel-react",
    "react-day-picker",
    "react-hook-form",
    "react-resizable-panels",
    "@hookform/resolvers",
    "zod",
    /^@radix-ui\//,
    /^@tanstack\//,
    /^@dnd-kit\//,
  ],
  // No `banner` override here — when we stay on the pure-esbuild path (object-form entries +
  // no `treeshake`), esbuild preserves the source file's leading `"use client"` directive
  // verbatim. Importantly, this means presentational primitives (badge, input, breadcrumbs, …)
  // that don't declare a directive stay server-renderable, while everything that does need a
  // client boundary keeps it.
};

/* ── One config, one pass: every component is a subpath entry (`import { Button } from
     "kineto/button"`). tsup writes `dist/<slug>.{js,d.ts}`; the package.json exports map uses a
     `./*` wildcard to expose them all without per-entry bookkeeping.

     The root barrel and the stylesheet copies are NOT produced here — `scripts/finalize-dist.mjs`
     writes them after tsup exits. They can't live in `onSuccess`: that fires when the JS pass
     finishes, BEFORE the DTS pass, and the DTS pass removes `.d.ts` files in `dist/` that aren't
     one of its entries — which silently deleted the generated `dist/index.d.ts`. */
export default defineConfig({
  ...COMMON,
  entry: perComponentEntries,
});
