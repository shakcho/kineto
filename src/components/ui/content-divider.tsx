import * as React from "react";

import { cn } from "@/lib/cn";

export type ContentDividerProps = React.HTMLAttributes<HTMLDivElement>;

/** A horizontal rule, optionally with a centered label (e.g. "OR"). */
const ContentDivider = React.forwardRef<HTMLDivElement, ContentDividerProps>(
  ({ className, children, ...props }, ref) => (
    <div
      ref={ref}
      role="separator"
      className={cn("flex items-center gap-3", className)}
      {...props}
    >
      <span className="h-px flex-1 bg-border" />
      {children ? (
        <>
          <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {children}
          </span>
          <span className="h-px flex-1 bg-border" />
        </>
      ) : null}
    </div>
  )
);
ContentDivider.displayName = "ContentDivider";

export { ContentDivider };
