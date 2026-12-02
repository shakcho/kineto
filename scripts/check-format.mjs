import { execFileSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import { check, getFileInfo, resolveConfig } from "prettier";

const git = (...args) => execFileSync("git", args, { encoding: "utf8" });
const base = process.argv[2] ?? git("merge-base", "HEAD", "origin/main").trim();
const paths = git("diff", "--name-only", "--diff-filter=ACMR", "-z", base, "--")
  .split("\0")
  .filter(Boolean);
const unformatted = [];
for (const filepath of paths) {
  const info = await getFileInfo(filepath, { ignorePath: ".prettierignore" });
  if (info.ignored || !info.inferredParser) continue;
  const source = await readFile(filepath, "utf8");
  const config = await resolveConfig(filepath);
  if (!(await check(source, { ...config, filepath }))) unformatted.push(filepath);
}
if (unformatted.length) {
  console.error("Run pnpm format on these files:");
  for (const file of unformatted) console.error(file);
  process.exitCode = 1;
} else {
  console.log("Changed files pass formatting checks.");
}
