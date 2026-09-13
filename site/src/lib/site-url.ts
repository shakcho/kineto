/* -------------------------------------------------------------------------------------------------
 * Absolute origin for this deployment.
 *
 * Load-bearing for the shadcn registry: `/r/*.json` is statically generated at build time, and each
 * item's `registryDependencies` are ABSOLUTE URLs baked into that JSON. Whatever this returns during
 * the build is what every consumer's `npx shadcn add` will fetch.
 *
 * This previously fell back to `http://localhost:3000` whenever `NEXT_PUBLIC_SITE_URL` was unset,
 * which is exactly what shipped to production: every item on the deployed site carried
 * `"registryDependencies": ["http://localhost:3000/r/cn.json", ...]`. On a consumer's machine that
 * is either connection-refused or — worse — their own dev server answering with HTML, so the CLI
 * aborts and writes NOTHING:
 *
 *   $ npx shadcn@latest add https://kineto-theta.vercel.app/r/accordion.json
 *   Request to http://localhost:3000/r/cn.json failed, reason: connect ECONNREFUSED
 *
 * The bug hid during local testing because the docs site itself runs on :3000 — the dependency URLs
 * resolved against the developer's own machine and everything looked fine.
 * ----------------------------------------------------------------------------------------------- */

function stripSlash(url: string): string {
  return url.replace(/\/+$/, "");
}

export function siteUrl(): string {
  // 1. Explicit override always wins — set this if the site is served from a custom domain.
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return stripSlash(explicit);

  /* 2. Vercel's own build-time vars, so a correct deploy needs no configuration at all.
        On a PRODUCTION deploy prefer the stable project domain; `VERCEL_URL` is the immutable
        per-deployment host, which is what a preview build should advertise (its registry must
        point at itself, not at production). Note `VERCEL_PROJECT_PRODUCTION_URL` is set on preview
        builds too, hence the explicit env check rather than a plain `??` chain. */
  const isProd = process.env.VERCEL_ENV === "production";
  const host = isProd
    ? process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
    : process.env.VERCEL_URL;
  if (host) return `https://${stripSlash(host)}`;

  /* 3. Any other hosted build reaching this point would bake localhost into the published registry
        and silently break `shadcn add` for everyone. Fail the build instead — a broken deploy that
        looks fine is far more expensive than a red build. Local `next build` is left alone so the
        production bundle can still be rehearsed offline. */
  if (process.env.VERCEL || process.env.CI) {
    throw new Error(
      "[kineto] Cannot determine the site origin for the shadcn registry. Set NEXT_PUBLIC_SITE_URL " +
        "(e.g. https://kineto-theta.vercel.app) in the deployment environment. Without it, every " +
        "/r/*.json would ship registryDependencies pointing at http://localhost:3000 and " +
        "`npx shadcn add` would fail on every consumer machine.",
    );
  }

  return "http://localhost:3000";
}
