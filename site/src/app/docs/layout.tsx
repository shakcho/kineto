import * as React from "react";

import { DocsSidebar } from "@/components/site/docs-sidebar";

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    // Docs get a wider column than the marketing `.container` (80rem) — the previews, the props
    // playground, and the component grid all want room. Sidebar fixed, content fills the rest.
    <div className="mx-auto w-full max-w-[100rem] px-4 sm:px-6 lg:px-8">
      <div className="lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-10">
        <DocsSidebar />
        <div className="min-w-0 py-10">{children}</div>
      </div>
    </div>
  );
}
