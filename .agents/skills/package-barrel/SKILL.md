---
name: package-barrel
description: Check Kineto's root JavaScript and declaration re-exports when changing src/index.ts or the package finalizer.
---

# Check the package barrel

From the repository root, run this command with Node.js 24.15.0.

```sh
node .agents/skills/package-barrel/check.mjs
```

A successful package finalization writes each declared module once, in first-seen order, to both root barrels. It rejects an empty export list or a missing JavaScript build output before writing either barrel. A dangling re-export can break consumers importing from `kineto`.

The Node script exhaustively checks 120 input combinations. It runs the real finalizer on every ordered list of zero through three exports of Button and Card, including repeats. It pairs each list with every subset of the `button.js`, `card.js`, and extra `motion-presets.js` build outputs. Each fixture starts without either barrel. The check covers the finalizer's handling of these export forms and build outputs. TypeScript resolution, actual tsup output, other export syntax, existing barrels, and concurrent file changes are outside scope.

## Investigate a failure

Read the export order and build outputs in the assertion. If the fixture represents a supported input, inspect the reported exit status or emitted barrel to determine whether the package contract broke. If the supported input or expected output changed intentionally, update the fixtures and expectations together.

To check the verifier, copy `scripts/finalize-dist.mjs` to a temporary file. Remove `|| missing.length` from the `writeBarrel` guard in that copy. Pass the copy's path as the argument to `check.mjs`. The verifier must report that an export of Button succeeded with an empty `dist` directory. Restore the copy and remove the `slugs.includes` guard to check that duplicate Button re-exports also fail. Run the normal command again afterward.

## Keep coverage current

This check covers `writeBarrel` in [scripts/finalize-dist.mjs](../../../scripts/finalize-dist.mjs), the export forms in [src/index.ts](../../../src/index.ts), and the build entry point in [package.json](../../../package.json). The coverage was confirmed against commit `77b5bf9792dfe2dccbd215b7d2df42b80904e103`.

When these files change, compare the check with the new behavior and rerun it with a deliberate break. Advance the commit only after you confirm that the check describes the code at the new commit. Use `/maintain-formal-verification-skill` to review coverage after changes that skipped this check.
