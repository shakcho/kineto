import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";

const output = execFileSync("npm", ["pack", "--dry-run", "--json"], {
  encoding: "utf8",
});
const [pack] = JSON.parse(output);
const files = new Map(pack.files.map(({ path, size }) => [path, size]));

const required = [
  "dist/index.js",
  "dist/index.d.ts",
  "dist/tokens.js",
  "dist/tokens.d.ts",
  "theme.css",
  "base.css",
  "README.md",
  "LICENSE",
];
for (const path of required) {
  assert.ok(files.get(path) > 0, `Missing or empty npm package file: ${path}`);
}

const { tokens } = await import("kineto/tokens");
assert.equal(tokens.color.brand, "hsl(var(--brand))");
console.log(`Verified ${files.size} npm package files and the tokens subpath.`);
