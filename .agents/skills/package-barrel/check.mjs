import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const finalizer = resolve(process.argv[2] ?? "scripts/finalize-dist.mjs");
assert.ok(existsSync(finalizer), `Missing finalizer: ${finalizer}`);

const modules = [
  { slug: "button", statement: 'export { Button } from "./components/ui/button";' },
  { slug: "card", statement: 'export { Card } from "./components/ui/card";' },
];
const builtSlugs = ["button", "card", "motion-presets"];
const exportLists = [[]];
let previousLength = [[]];
for (let length = 1; length <= 3; length++) {
  previousLength = previousLength.flatMap((list) => modules.map((entry) => [...list, entry]));
  exportLists.push(...previousLength);
}

const scratch = mkdtempSync(join(tmpdir(), "kineto-package-barrel-"));
let checked = 0;
try {
  for (const exports of exportLists) {
    const expected = [...new Set(exports.map(({ slug }) => slug))];
    for (let mask = 0; mask < 2 ** builtSlugs.length; mask++) {
      const built = builtSlugs.filter((_, index) => mask & (1 << index));
      const missing = expected.filter((slug) => !built.includes(slug));
      const description = `src/index.ts exports [${exports.map(({ slug }) => slug)}], dist contains [${built}]`;
      const fixture = join(scratch, String(checked));
      mkdirSync(join(fixture, "src/styles"), { recursive: true });
      mkdirSync(join(fixture, "dist"));
      writeFileSync(join(fixture, "src/index.ts"), exports.map(({ statement }) => statement).join("\n"));
      writeFileSync(join(fixture, "src/styles/base.css"), "");
      writeFileSync(join(fixture, "src/styles/theme.css"), "");
      for (const slug of built) writeFileSync(join(fixture, "dist", `${slug}.js`), "");

      const result = spawnSync(process.execPath, [finalizer], { cwd: fixture, encoding: "utf8" });
      if (result.error) throw result.error;
      assert.equal(result.signal, null, description);
      const outputs = ["index.js", "index.d.ts"].map((file) => join(fixture, "dist", file));
      if (!expected.length || missing.length) {
        const diagnostic = missing.length ? `no dist output for ${missing.join(", ")}` : "no exports found in src/index.ts";
        assert.equal(result.status, 1, `Expected build rejection when ${description}\n${result.stderr}`);
        assert.ok(result.stderr.includes(`[kineto] cannot generate barrel: ${diagnostic}`), description);
        for (const output of outputs) assert.ok(!existsSync(output), `Unexpected ${output} when ${description}`);
      } else {
        assert.equal(result.status, 0, `Expected build success when ${description}\n${result.stderr}`);
        const expectedStatements = expected.map((slug) => `export * from "./${slug}.js";`);
        for (const output of outputs) {
          const statements = readFileSync(output, "utf8").replace(/\/\*[\s\S]*?\*\//g, "").split(/\r?\n/)
            .map((line) => line.trim())
            .filter(Boolean);
          assert.deepEqual(statements, expectedStatements, `${output} when ${description}`);
        }
      }
      checked++;
    }
  }
} finally {
  rmSync(scratch, { recursive: true, force: true });
}
console.log(`Package barrel contract passed for all ${checked} fixtures.`);
