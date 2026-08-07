import { promises as fs } from "node:fs";
import path from "node:path";

/**
 * Reads a component's real source file from disk so the docs "copy" block is always
 * byte-for-byte in sync with what ships. Server-only — runs at build/request time.
 *
 * `relativePath` is repo-root-relative (e.g. `src/components/ui/button.tsx`, straight from the
 * registry `sourcePath`). The Next process runs with its cwd at `site/`, so the repo root — where
 * the library `src/` lives — is one level up.
 */
const repoRoot = path.join(process.cwd(), "..");

export async function getSource(relativePath: string): Promise<string> {
  const filePath = path.join(repoRoot, relativePath);
  try {
    const contents = await fs.readFile(filePath, "utf8");
    return contents.trimEnd();
  } catch {
    return `// Source unavailable: ${relativePath}`;
  }
}
