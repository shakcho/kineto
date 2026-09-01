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
export function InstallTabs({ slug }: { slug: string }) {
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
          Installs the published library; import the component (or its tree-shakeable subpath).
        </p>
        <CodeBlock language="bash" code={`npm i kineto`} />
        <div className="mt-3">
          <CodeBlock
            language="tsx"
            code={`import "kineto/theme.css";\nimport { /* ... */ } from "kineto/${slug}";`}
          />
        </div>
      </TabsContent>
    </Tabs>
  );
}
