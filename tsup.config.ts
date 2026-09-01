import { cp, readdir } from "node:fs/promises";
import { basename, extname, join } from "node:path";
import { defineConfig, type Options } from "tsup";

/* -------------------------------------------------------------------------------------------------
 * kineto — library build
 *
 * Strategy:
 *  - ONE entry per component file plus a root `src/index.ts` barrel. Per-component entries are
 *    declared as an OBJECT map (slug → source), not a glob array. This is critical:
 *    tsup switches to a Rollup-coordinated pipeline whenever it sees an array of entries, and
 *    Rollup strips top-level `"use client"` directives ("Module level directives cause errors
 *    when bundled" warning). Object-form keeps each entry on the pure-esbuild path, where the
 *    `banner.js` below survives intact. We re-discover the file list on every build via fs.
 *  - ESM only. Modern bundlers and Next 13+ have moved to ESM; shipping CJS doubles build time
 *    and adds a "dual package hazard" footgun (two copies of module state if both formats load).
 *    Drop a `cjs` format here only if a consumer specifically asks.
 *  - All peers (React/Motion/Radix/Recharts/cmdk/embla/lucide/…) are EXTERNAL. The library ships
 *    ~zero bundled vendor code; consumers dedupe through their own node_modules.
 *  - After bundling, copy the two publishable stylesheets to the PACKAGE ROOT (not `dist/`), so
 *    they sit at a stable, short path for consumers: `kineto/theme.css` and `kineto/base.css`.
 *    Root placement matters because the documented setup reaches them by relative path
 *    (`../node_modules/kineto/theme.css`) alongside the `@source` line, and a `dist/` segment in
 *    the middle of that is noise the consumer has to get right.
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

export default defineConfig([
  /* ── Root barrel: `import { Button } from "kineto"` */
  {
    ...COMMON,
    entry: { index: "src/index.ts" },
    /* The barrel is a single bundled module: esbuild inlines all 85 components into one file,
       and the `"use client"` directives of the inlined sources do NOT survive that merge. Without
       a directive of its own the barrel is compiled as a Server Component by Next's App Router,
       and the build dies at page-data collection with `createContext is not a function`. The
       banner re-establishes one client boundary for the whole barrel.

       Trade-off: this makes the barrel client-only, so presentational primitives (badge, input,
       separator, …) stop being server-renderable when imported from the root. The per-component
       subpath entries below keep their original per-file directives, so
       `import { Badge } from "kineto/badge"` is still the server-safe path. */
    banner: { js: '"use client";' },
    async onSuccess() {
      /* Straight copies, deliberately. We ship NO pre-built CSS and declare no `@source` of our
         own: the consumer's Tailwind build is the single place classes get resolved, so their
         `@source` line covers our components exactly like their own files, and they get only
         the utilities they actually use. The cost is that the `@source` is a required setup
         step — omit it and Tailwind skips node_modules and the components render unstyled — so
         it leads the README and both stylesheet headers.

         `src/styles/kineto.css` is NOT copied: it's the docs site's aggregator, and its relative
         `@import "./theme.css"` would resolve to the wrong place from the package root. */
      await cp("src/styles/theme.css", "theme.css");
      await cp("src/styles/base.css", "base.css");
      // eslint-disable-next-line no-console
      console.log("[kineto] copied theme.css + base.css → package root");
    },
  },

  /* ── Per-component subpath entries: `import { Button } from "kineto/components/ui/button"`
       Object-form entry map (slug → source) keeps tsup in pure-esbuild mode so the
       `"use client"` banner survives. tsup writes `dist/<slug>.{js,d.ts}`; the package.json
       exports map uses a `./*` wildcard to expose them all without per-entry bookkeeping. */
  {
    ...COMMON,
    entry: perComponentEntries,
  },
]);
