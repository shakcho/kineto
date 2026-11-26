import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getEntry, registry } from "@/lib/registry";
import { getSource } from "@/lib/get-source";
import { exportNames } from "@/lib/registry-build";
import { highlightCode } from "@/lib/highlight";
import { ComponentPreview } from "@/components/site/component-preview";
import { PropTable } from "@/components/site/prop-table";
import { ComponentInstall } from "@/components/site/component-install";
import { PreviewPlaygroundTabs } from "@/components/site/preview-playground-tabs";
import { hasPlayground } from "@/lib/playground";

export function generateStaticParams() {
  return registry.map((entry) => ({ slug: entry.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const entry = getEntry(params.slug);
  if (!entry) return { title: "Not found — Kineto" };
  return {
    title: `${entry.title} — Kineto`,
    description: entry.description,
  };
}

export default async function ComponentDocPage({
  params,
}: {
  params: { slug: string };
}) {
  const entry = getEntry(params.slug);
  if (!entry) notFound();

  const source = await getSource(entry.sourcePath);
  const sourceHtml = await highlightCode(source, "tsx");
  // Real export names for the npm install snippet, parsed from the source we already loaded.
  const exports = exportNames(source);
  const Demo = entry.demo;

  // The static preview is rendered on the server (it needs the Shiki-highlighted source). When the
  // component has a playground config, it's shown under a Preview tab alongside the live Playground.
  const preview = (
    <ComponentPreview code={source} codeHtml={sourceHtml} padded={!entry.fullBleed}>
      <Demo />
    </ComponentPreview>
  );

  return (
    <div className="mx-auto max-w-6xl">
      <div>
        <span className="text-sm font-semibold uppercase tracking-[0.18em] text-brand">
          {entry.category}
        </span>
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          {entry.title}
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{entry.description}</p>

        <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-border bg-muted/40 px-3 py-2 text-sm">
          <span className="font-medium text-foreground">Motion</span>
          <span className="text-muted-foreground">{entry.motionNote}</span>
        </div>
      </div>

      <section className="mt-12">
        <h2 className="mb-4 font-display text-xl font-semibold tracking-tight">
          Install
        </h2>
        <ComponentInstall slug={entry.slug} exportNames={exports} />
      </section>

      <section className="mt-12">
        <h2 className="mb-4 font-display text-xl font-semibold tracking-tight">
          Preview
        </h2>
        {hasPlayground(entry.slug) ? (
          <PreviewPlaygroundTabs slug={entry.slug} preview={preview} />
        ) : (
          preview
        )}
        <p className="mt-3 font-mono text-xs text-muted-foreground">
          {entry.sourcePath}
        </p>
      </section>

      <section className="mt-12">
        <h2 className="mb-4 font-display text-xl font-semibold tracking-tight">
          Props
        </h2>
        <PropTable rows={entry.props} />
      </section>
    </div>
  );
}
