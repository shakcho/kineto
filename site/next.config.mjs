/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    // The docs site lives in `site/` but imports the library's component *source* from `../src`
    // (one folder up, outside the Next root) via the `@/*` alias. `externalDir` lets the Next
    // compiler transpile those out-of-root `.tsx` files instead of rejecting them.
    externalDir: true,
    // Next 14.2 + pnpm can hit flaky webpack-runtime chunk errors when prerendering
    // pages across parallel workers. Running static generation single-process is stable.
    workerThreads: false,
    cpus: 1,
    // Let shiki load its grammars/themes at runtime instead of being bundled.
    serverComponentsExternalPackages: ["shiki"],
  },
};

export default nextConfig;
