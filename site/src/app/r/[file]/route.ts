/* -------------------------------------------------------------------------------------------------
 * /r/[file].json — the shadcn-CLI registry endpoint.
 *
 * Serves one static JSON file per registry item (plus `registry.json` index and `kineto-theme.json`),
 * so consumers can:  npx shadcn@latest add <site>/r/button.json
 *
 * These are statically generated at `next build` (force-static + generateStaticParams), so a normal
 * Next deployment serves them as plain JSON with no server work. Set NEXT_PUBLIC_SITE_URL in
 * production so the cross-item `registryDependencies` URLs point at the deployed origin; locally it
 * falls back to http://localhost:3000, which is what `shadcn add http://localhost:3000/r/...` uses.
 * ----------------------------------------------------------------------------------------------- */

import { getEntry } from "@/lib/registry";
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

const BASE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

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
