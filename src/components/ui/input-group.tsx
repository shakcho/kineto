import * as React from "react";
import { Input, type InputProps } from "@/components/ui/input";
import { Textarea, type TextareaProps } from "@/components/ui/textarea";
import { cn } from "@/lib/cn";

interface InputGroupAdornments {
  startAdornment?: React.ReactNode;
  endAdornment?: React.ReactNode;
  containerClassName?: string;
}

const groupClassName =
  "flex min-h-10 rounded-lg border border-input bg-card shadow-xs has-[:focus-visible]:border-ring has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring/40";
const controlClassName = "min-w-0 flex-1 border-0 bg-transparent shadow-none focus-visible:ring-0";

export interface InputGroupProps extends InputProps, InputGroupAdornments {}

const InputGroup = React.forwardRef<HTMLInputElement, InputGroupProps>(
  ({ startAdornment, endAdornment, containerClassName, className, ...props }, ref) => (
    <div
      className={cn(
        groupClassName,
        "items-center",
        containerClassName,
      )}
    >
      {startAdornment != null && (
        <div className="flex shrink-0 items-center ps-3 text-sm text-muted-foreground">{startAdornment}</div>
      )}
      <Input
        {...props}
        ref={ref}
        className={cn(controlClassName, className)}
      />
      {endAdornment != null && (
        <div className="flex shrink-0 items-center pe-3 text-sm text-muted-foreground">{endAdornment}</div>
      )}
    </div>
  ),
);
InputGroup.displayName = "InputGroup";

export interface InputGroupTextareaProps extends TextareaProps {
  footer?: React.ReactNode;
  containerClassName?: string;
}

const InputGroupTextarea = React.forwardRef<HTMLTextAreaElement, InputGroupTextareaProps>(
  ({ footer, containerClassName, className, ...props }, ref) => (
    <div className={cn(groupClassName, "flex-col", containerClassName)}>
      <Textarea {...props} ref={ref} className={cn(controlClassName, className)} />
      {footer != null && (
        <div className="flex items-center gap-2 border-t border-border px-3 py-2 text-sm text-muted-foreground">
          {footer}
        </div>
      )}
    </div>
  ),
);
InputGroupTextarea.displayName = "InputGroupTextarea";

export { InputGroup, InputGroupTextarea };
