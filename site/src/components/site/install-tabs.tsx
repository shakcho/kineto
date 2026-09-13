"use client";

import * as React from "react";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { CodeBlock } from "@/components/site/code-block";

/**
 * The two ways to consume a kineto component, side by side:
 *   - shadcn CLI — copies the source into the consumer's own project (the community's default)
 *   - npm        — installs the published library and imports the component
 *
 * The CLI registry URL points at NEXT_PUBLIC_SITE_URL (set in production) and falls back to the
 * current origin in the browser, so the copied command works against whatever host is serving docs.
 */
/* Keep the generated import on one line while it reads comfortably; past that, break it so the
   wide composite components (menubar, context-menu, …) don't force a horizontal scroll. */
function importSnippet(from: string, names: string[]): string {
  if (!names.length) return `import { /* ... */ } from "${from}";`;
  const oneLine = `import { ${names.join(", ")} } from "${from}";`;
  if (oneLine.length <= 76) return oneLine;
  return `import {\n${names.map((n) => `  ${n},`).join("\n")}\n} from "${from}";`;
}

export function InstallTabs({ slug, exportNames }: { slug: string; exportNames: string[] }) {
  const [origin, setOrigin] = React.useState(
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "",
  );

  React.useEffect(() => {
    if (!origin && typeof window !== "undefined") setOrigin(window.location.origin);
  }, [origin]);

  const registryUrl = `${origin || "https://your-site"}/r/${slug}.json`;

  return (
    <Tabs defaultValue="cli">
      <TabsList>
        <TabsTrigger value="cli">shadcn CLI</TabsTrigger>
        <TabsTrigger value="npm">npm</TabsTrigger>
      </TabsList>
      <TabsContent value="cli">
        <p className="mb-3 text-sm text-muted-foreground">
          Copies the source straight into your project — yours to own and edit. Run the theme once
          (<code className="font-mono text-xs">kineto-theme</code>) so the tokens are present.
        </p>
        <CodeBlock language="bash" code={`npx shadcn@latest add ${registryUrl}`} />
      </TabsContent>
      <TabsContent value="npm">
        <p className="mb-3 text-sm text-muted-foreground">
          Installs the published library. The root import tree-shakes — unused components are
          dropped by your bundler.
        </p>
        <CodeBlock language="bash" code={`npm i kineto`} />
        <div className="mt-3">
          <CodeBlock
            language="tsx"
            code={`import "kineto/theme.css";\n${importSnippet("kineto", exportNames)}`}
          />
        </div>
        {/* The one case where the root import is not enough. Next registers a client entry for
            every "use client" module a Server Component can reach through a barrel, and client
            entries are graph roots webpack will not shake — so a Server Component importing
            `kineto` pulls all 90 components. It affects every component library, not just this
            one, which is why Next ships `optimizePackageImports` (it rewrites barrel imports to
            subpath imports at compile time). Client Components are unaffected. */}
        <div className="mt-4 rounded-lg border border-border bg-muted/40 p-3">
          <p className="text-sm text-muted-foreground">
            <span className="font-medium text-foreground">Next.js App Router:</span> a{" "}
            <em>Server</em> Component importing any barrel pulls in every component — a Next
            limitation, not a kineto one. Add this once and the root import is optimal again:
          </p>
          <div className="mt-3">
            <CodeBlock
              language="js"
              code={`// next.config.mjs\nexport default { experimental: { optimizePackageImports: ["kineto"] } };`}
            />
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            Or skip the config and import the subpath directly — identical output, no setup:
          </p>
          <div className="mt-3">
            <CodeBlock language="tsx" code={importSnippet(`kineto/${slug}`, exportNames)} />
          </div>
        </div>
      </TabsContent>
    </Tabs>
  );
}
