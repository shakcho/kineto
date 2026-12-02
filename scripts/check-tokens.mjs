import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { tokens } from "kineto/tokens";

const css = readFileSync(new URL("../theme.css", import.meta.url), "utf8");
const declarations = new Map(
  Array.from(css.matchAll(/^\s*(--[\w-]+):\s*([^;]+);/gm), ([, name, value]) => [
    name,
    value.trim().replace(/\s+/g, " "),
  ]),
);

for (const value of [
  ...Object.values(tokens.spacing),
  ...Object.values(tokens.typography.fontSize),
  ...Object.values(tokens.motion.duration),
  ...Object.values(tokens.motion.easing),
]) {
  const name = /^var\((--[\w-]+)\)$/.exec(value)?.[1];
  assert.ok(name && declarations.has(name), `Missing CSS token for ${value}`);
}

for (const [name, value] of Object.entries({
  "--font-sans": tokens.typography.fontFamily.body,
  "--font-display": tokens.typography.fontFamily.display,
  "--font-mono": tokens.typography.fontFamily.mono,
  "--ease-out": tokens.motion.easing.out,
  "--ease-in-out": tokens.motion.easing.inOut,
  ...Object.fromEntries(
    Object.entries(tokens.shadow).map(([key, value]) => [`--shadow-${key}`, value]),
  ),
  ...Object.fromEntries(
    Object.entries(tokens.radius)
      .filter(([key]) => key !== "base")
      .map(([key, value]) => [`--radius-${key}`, value]),
  ),
})) {
  assert.equal(declarations.get(name), value, `CSS and JS differ for ${name}`);
}

console.log("CSS and JavaScript design tokens agree.");
