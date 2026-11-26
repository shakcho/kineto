import * as React from "react";
import { cn } from "@/lib/cn";

const textSizes = {
  sm: "text-sm",
  base: "text-base",
  lg: "text-lg",
};

const titleSizes = {
  sm: "text-lg",
  md: "text-2xl",
  lg: "text-3xl sm:text-4xl",
};

const tones = {
  default: "text-foreground",
  muted: "text-muted-foreground",
};

export interface TextProps extends React.HTMLAttributes<HTMLElement> {
  as?: "p" | "span" | "div";
  size?: keyof typeof textSizes;
  tone?: keyof typeof tones;
}

export function Text({ as: Element = "p", size = "base", tone = "default", className, ...props }: TextProps) {
  return <Element className={cn("font-sans", textSizes[size], tones[tone], className)} {...props} />;
}

export interface TitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  size?: keyof typeof titleSizes;
}

export function Title({ as: Heading = "h2", size = "md", className, ...props }: TitleProps) {
  return (
    <Heading
      className={cn("font-display font-semibold tracking-tight text-foreground", titleSizes[size], className)}
      {...props}
    />
  );
}
