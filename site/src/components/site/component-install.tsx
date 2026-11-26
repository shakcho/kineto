import Link from "next/link";

import { CodeBlock } from "@/components/site/code-block";

function importSnippet(from: string, names: string[]): string {
  if (!names.length) return `import { /* ... */ } from "${from}";`;
  const oneLine = `import { ${names.join(", ")} } from "${from}";`;
  if (oneLine.length <= 76) return oneLine;
  return `import {\n${names.map((n) => `  ${n},`).join("\n")}\n} from "${from}";`;
}

export function ComponentInstall({ slug, exportNames }: { slug: string; exportNames: string[] }) {
  return (
    <div>
      <p className="mb-3 text-sm text-muted-foreground">
        Install Kineto and follow the{" "}
        <Link href="/docs#design-tokens" className="underline underline-offset-4">theme setup</Link>{" "}
        once in your app.
      </p>
      <CodeBlock language="bash" code="npm install kineto" />
      <div className="mt-3">
        <CodeBlock language="tsx" code={importSnippet(`kineto/${slug}`, exportNames)} />
      </div>
    </div>
  );
}
