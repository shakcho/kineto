/* -------------------------------------------------------------------------------------------------
 * kineto — post-build packaging step (run by `build:lib` AFTER tsup)
 *
 * Runs here rather than in tsup's `onSuccess` because `onSuccess` fires when the JS pass finishes,
 * BEFORE the DTS pass — and the DTS pass removes `.d.ts` files in `dist/` that aren't one of its
 * entries, which silently deleted the generated `dist/index.d.ts`. A post-tsup step has no such
 * ordering hazard.
 * ----------------------------------------------------------------------------------------------- */
import { cp, readFile, readdir, writeFile } from "node:fs/promises";
import { basename, extname, join } from "node:path";

const DIST = "dist";

/* -------------------------------------------------------------------------------------------------
 * Barrel generation
 *
 * `dist/index.js` is written by hand as a chain of `export * from "./<slug>.js"` rather than built
 * by esbuild from `src/index.ts`. This is a correctness fix, not a style preference — bundling the
 * barrel breaks tree shaking outright:
 *
 *   Rollup, `import { Button } from "kineto"`, all vendor deps external:
 *     bundled barrel   211,018 bytes  + recharts, @tanstack/react-table, @dnd-kit x3, cmdk, embla,
 *                                       react-hook-form, react-day-picker and 24 @radix-ui packages
 *     re-export barrel   3,085 bytes  + react, jsx-runtime, motion, radix-slot, clsx, cva, twMerge
 *                                       (byte-identical to `import { Button } from "kineto/button"`)
 *
 * Why bundling defeated it: esbuild inlined all 90 components into ONE module, and `sideEffects` in
 * package.json is MODULE-granular — with a single module there is nothing to drop at module level,
 * so everything fell to statement-level DCE inside that one file. That failed on two anchors which
 * pin each other, so fixing either alone was worthless (211,018 -> 213,493 / 202,203 bytes):
 *   1. ~200 top-level factory calls (`React.forwardRef(...)`, `createContext(...)`, `cva(...)`) that
 *      esbuild does not mark pure, because they call into external modules it cannot prove pure —
 *      so a bundler must assume side effects and keep the statement;
 *   2. 156 top-level `X.displayName = "..."` mutations, each reading and mutating its component
 *      binding and thereby pinning it alive.
 * Keeping a component's statement keeps its imports, which is how one `Button` dragged in recharts.
 *
 * Re-exporting sidesteps both: 90 separate modules means plain module-level tree shaking does the
 * work, with no reliance on a minifier's statement DCE across a 6,700-line file.
 *
 * CAVEAT — this fixes Rollup/Vite outright, but for Next it only ENABLES the fix. Next turns every
 * `"use client"` module reachable from a barrel into a client entry, and client entries are graph
 * roots webpack will not shake away, so the barrel alone buys nothing there. What it buys is
 * eligibility for `experimental.optimizePackageImports`, which rewrites barrel imports to subpath
 * imports at compile time — impossible against the old single-module barrel, since there were no
 * per-name modules to rewrite to. Next 14, page rendering one <Button>, First Load JS:
 *
 *                              plain      + optimizePackageImports
 *     old bundled barrel       450 kB     459 kB   (nothing to rewrite -> no effect)
 *     re-export barrel         476 kB     131 kB   (== subpath baseline)
 *     `kineto/button`          131 kB     131 kB
 *
 * So README tells Next users to add that one config line, and points everyone else at subpaths as
 * the form that is optimal with no configuration anywhere.
 *
 * It also retires the `"use client"` banner the bundled barrel needed. Each `dist/<slug>.js` keeps
 * its own directive (70 of 90 carry one), so the barrel needs none of its own and the 20
 * directive-free primitives (badge, input, container, ...) are server-renderable from the root
 * import again — previously only `kineto/badge` was.
 *
 * `export *` (not a named re-export list) so the surface cannot drift as components gain exports.
 * Verified equivalent for tree shaking: both forms produce the same 3,085 bytes.
 * ----------------------------------------------------------------------------------------------- */
async function writeBarrel() {
  /* `src/index.ts` stays the source of truth for the PUBLIC SURFACE — it deliberately omits
     docs-site-only modules (registry, source loaders, Shiki, sidebar/providers). We take its
     specifier list and order, mapping each source path to its flat dist slug
     (`./components/ui/button` -> `button`, `./lib/cn` -> `cn`). */
  const source = await readFile("src/index.ts", "utf8");
  const slugs = [];
  for (const [, spec] of source.matchAll(/from\s+"\.\/([^"]+)"/g)) {
    const slug = basename(spec);
    if (!slugs.includes(slug)) slugs.push(slug);
  }

  /* Fail the build loudly rather than shipping a barrel with a dangling re-export. Trips if a
     component is renamed, or if `src/index.ts` starts exporting something tsup didn't emit. The
     reverse (a dist file absent from the barrel) is intentional: that is how a module stays
     subpath-only. */
  const built = new Set(
    (await readdir(DIST)).filter((f) => extname(f) === ".js").map((f) => basename(f, ".js")),
  );
  const missing = slugs.filter((s) => !built.has(s));
  if (!slugs.length || missing.length) {
    throw new Error(
      `[kineto] cannot generate barrel: ${
        missing.length ? `no dist output for ${missing.join(", ")}` : "no exports found in src/index.ts"
      }`,
    );
  }

  const header =
    "/* GENERATED by scripts/finalize-dist.mjs — do not edit. Source of truth: src/index.ts */\n" +
    "/* Re-export barrel: keeps each component its own module so bundlers can tree-shake, and\n" +
    '   lets each file keep its own "use client" directive. See writeBarrel() for the numbers. */\n';
  /* Same text for both: `export *` is valid in a .d.ts, and TypeScript maps a relative `./x.js`
     specifier to `./x.d.ts` in every moduleResolution mode — including the node10 fallback the
     `typesVersions` block in package.json exists to serve. */
  const body = slugs.map((s) => `export * from "./${s}.js";`).join("\n");
  await writeFile(join(DIST, "index.js"), `${header}${body}\n`);
  await writeFile(join(DIST, "index.d.ts"), `${header}${body}\n`);

  console.log(`[kineto] generated barrel -> dist/index.js + index.d.ts (${slugs.length} modules)`);
}

async function copyStylesheets() {
  /* Straight copies, deliberately. We ship NO pre-built CSS and declare no `@source` of our own:
     the consumer's Tailwind build is the single place classes get resolved, so their `@source`
     line covers our components exactly like their own files, and they get only the utilities they
     actually use. The cost is that the `@source` is a required setup step — omit it and Tailwind
     skips node_modules and the components render unstyled — so it leads the README and both
     stylesheet headers.

     They land at the PACKAGE ROOT, not `dist/`, so they sit at a stable short path for consumers
     (`kineto/theme.css`). Root placement matters because the documented setup reaches them by
     relative path (`../node_modules/kineto/theme.css`) alongside the `@source` line, and a `dist/`
     segment in the middle of that is noise the consumer has to get right.

     `src/styles/kineto.css` is NOT copied: it's the docs site's aggregator, and its relative
     `@import "./theme.css"` would resolve to the wrong place from the package root. */
  await cp("src/styles/theme.css", "theme.css");
  await cp("src/styles/base.css", "base.css");
  console.log("[kineto] copied theme.css + base.css -> package root");
}

await writeBarrel();
await copyStylesheets();
