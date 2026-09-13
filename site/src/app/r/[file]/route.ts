/* -------------------------------------------------------------------------------------------------
 * /r/[file].json — the shadcn-CLI registry endpoint.
 *
 * Serves one static JSON file per registry item (plus `registry.json` index and `kineto-theme.json`),
 * so consumers can:  npx shadcn@latest add <site>/r/button.json
 *
 * These are statically generated at `next build` (force-static + generateStaticParams), so a normal
 * Next deployment serves them as plain JSON with no server work. The cross-item
 * `registryDependencies` are ABSOLUTE URLs fixed at build time by `siteUrl()`, which derives the
 * origin from Vercel's own env vars and refuses to fall back to localhost on a hosted build.
 * ----------------------------------------------------------------------------------------------- */

import { getEntry } from "@/lib/registry";
import { siteUrl } from "@/lib/site-url";
import {
  allRegistryFiles,
  buildComponentItem,
  buildLibItem,
  buildRegistryIndex,
  buildThemeItem,
  LIB_ITEMS,
} from "@/lib/registry-build";

export const dynamic = "force-static";

export function generateStaticParams() {
  return allRegistryFiles().map((file) => ({ file }));
}

/* Resolved once per build. See `siteUrl()` — this value is baked into every item's absolute
   `registryDependencies`, so getting it wrong silently breaks `shadcn add` for all consumers. */
const BASE_URL = siteUrl();

export async function GET(_req: Request, { params }: { params: { file: string } }) {
  const { file } = params;
  if (!file.endsWith(".json")) {
    return new Response("Not found", { status: 404 });
  }
  const name = file.slice(0, -".json".length);

  let body: unknown;
  if (name === "registry") {
    body = buildRegistryIndex(BASE_URL);
  } else if (name === "kineto-theme") {
    body = await buildThemeItem();
  } else if (LIB_ITEMS.some((i) => i.name === name)) {
    body = await buildLibItem(name, BASE_URL);
  } else {
    const entry = getEntry(name);
    if (!entry) return new Response("Not found", { status: 404 });
    body = await buildComponentItem(entry, BASE_URL);
  }

  return Response.json(body, {
    headers: { "Cache-Control": "public, max-age=3600, s-maxage=3600" },
  });
}
