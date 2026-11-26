import * as React from "react";
import { Input, type InputProps } from "@/components/ui/input";
import { cn } from "@/lib/cn";

export interface InputGroupProps extends InputProps {
  startAdornment?: React.ReactNode;
  endAdornment?: React.ReactNode;
  containerClassName?: string;
}

const InputGroup = React.forwardRef<HTMLInputElement, InputGroupProps>(
  ({ startAdornment, endAdornment, containerClassName, className, ...props }, ref) => (
    <div
      className={cn(
        "flex min-h-10 items-center rounded-lg border border-input bg-card shadow-xs",
        "has-[:focus-visible]:border-ring has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring/40",
        containerClassName,
      )}
    >
      {startAdornment != null && (
        <div className="flex shrink-0 items-center ps-3 text-sm text-muted-foreground">{startAdornment}</div>
      )}
      <Input
        {...props}
        ref={ref}
        className={cn(
          "min-w-0 flex-1 border-0 bg-transparent shadow-none focus-visible:ring-0",
          className,
        )}
      />
      {endAdornment != null && (
        <div className="flex shrink-0 items-center pe-3 text-sm text-muted-foreground">{endAdornment}</div>
      )}
    </div>
  ),
);
InputGroup.displayName = "InputGroup";

export { InputGroup };
