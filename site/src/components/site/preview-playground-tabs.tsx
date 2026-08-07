"use client";

import * as React from "react";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Playground } from "@/components/site/playground";

/**
 * Tab switch between the static preview (the curated demo + copyable source, rendered on the
 * server and passed in as `preview`) and the interactive props Playground. Only rendered for
 * components that have a playground config; otherwise the doc page shows `preview` directly.
 */
export function PreviewPlaygroundTabs({
  slug,
  preview,
}: {
  slug: string;
  preview: React.ReactNode;
}) {
  return (
    <Tabs defaultValue="preview">
      <TabsList className="mb-4">
        <TabsTrigger value="preview">Preview</TabsTrigger>
        <TabsTrigger value="playground">Playground</TabsTrigger>
      </TabsList>
      <TabsContent value="preview">{preview}</TabsContent>
      <TabsContent value="playground">
        <Playground slug={slug} />
      </TabsContent>
    </Tabs>
  );
}
