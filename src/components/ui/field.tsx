import * as React from "react";
import { cn } from "@/lib/cn";

type FieldControlProps = Pick<
  React.InputHTMLAttributes<HTMLInputElement>,
  "id" | "aria-describedby" | "aria-invalid"
>;

export interface FieldProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  label: React.ReactNode;
  description?: React.ReactNode;
  error?: React.ReactNode;
  children: React.ReactElement<FieldControlProps>;
}

export function Field({ label, description, error, children, className, ...props }: FieldProps) {
  const id = React.useId();
  const controlId = children.props.id ?? id;
  const descriptionId = description == null ? undefined : `${id}-description`;
  const errorId = error == null ? undefined : `${id}-error`;
  const describedBy = [children.props["aria-describedby"], descriptionId, errorId]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={cn("grid gap-2", className)} {...props}>
      <label htmlFor={controlId} className="text-sm font-medium text-foreground">{label}</label>
      {React.cloneElement(children, {
        id: controlId,
        "aria-describedby": describedBy || undefined,
        "aria-invalid": errorId ? true : children.props["aria-invalid"],
      })}
      {descriptionId && <p id={descriptionId} className="text-sm text-muted-foreground">{description}</p>}
      {errorId && <p id={errorId} className="text-sm text-destructive">{error}</p>}
    </div>
  );
}
