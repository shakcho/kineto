"use client";

import { useId, useState, type ReactNode } from "react";
import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";

import { Button } from "@/components/ui/button";
import { Title } from "@/components/ui/typography";
import { cn } from "@/lib/cn";
import { fadeUp, staggerContainer } from "@/lib/motion-presets";

export interface OnboardingSplashProps extends Omit<HTMLMotionProps<"section">, "title"> {
  title: ReactNode;
  description?: ReactNode;
  visual?: ReactNode;
  primaryAction: ReactNode;
  secondaryAction?: ReactNode;
  headingAs?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
}

export function OnboardingSplash({
  title,
  description,
  visual,
  primaryAction,
  secondaryAction,
  headingAs = "h1",
  className,
  ...props
}: OnboardingSplashProps) {
  const titleId = useId();
  const descriptionId = useId();
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      aria-labelledby={titleId}
      aria-describedby={description == null ? undefined : descriptionId}
      className={cn(
        "grid w-full justify-items-center gap-5 rounded-2xl border border-border bg-card px-5 py-12 text-center text-card-foreground shadow-soft sm:px-10 sm:py-16",
        className,
      )}
      variants={staggerContainer(0.06)}
      initial={reduceMotion ? false : "hidden"}
      animate="visible"
      {...props}
    >
      {visual != null && <motion.div variants={fadeUp}>{visual}</motion.div>}
      <motion.div variants={fadeUp} className="grid max-w-md gap-3">
        <Title as={headingAs} size="lg" id={titleId} className="text-balance text-card-foreground">
          {title}
        </Title>
        {description != null && (
          <div id={descriptionId} className="text-pretty text-muted-foreground">
            {description}
          </div>
        )}
      </motion.div>
      <motion.div
        variants={fadeUp}
        className="flex w-full flex-col justify-center gap-2 sm:w-auto sm:flex-row"
      >
        {primaryAction}
        {secondaryAction}
      </motion.div>
    </motion.section>
  );
}

export type OnboardingStep = Pick<OnboardingSplashProps, "title" | "description" | "visual">;

export interface OnboardingFlowProps extends Omit<
  OnboardingSplashProps,
  keyof OnboardingStep | "primaryAction" | "secondaryAction"
> {
  steps: readonly [OnboardingStep, ...OnboardingStep[]];
  onComplete: () => void;
  onSkip?: () => void;
  nextLabel?: string;
  backLabel?: string;
  completeLabel?: string;
  skipLabel?: string;
}

export function OnboardingFlow({
  steps,
  onComplete,
  onSkip,
  nextLabel = "Next",
  backLabel = "Back",
  completeLabel = "Get started",
  skipLabel = "Skip",
  ...props
}: OnboardingFlowProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = Math.min(activeIndex, steps.length - 1);
  const step = steps[current] ?? steps[0];
  const isLast = current === steps.length - 1;

  return (
    <OnboardingSplash
      {...props}
      title={step.title}
      visual={step.visual}
      description={
        <>
          {step.description}
          {steps.length > 1 && (
            <p aria-live="polite" aria-atomic="true" className="mt-3 text-xs">
              Step {current + 1} of {steps.length}
            </p>
          )}
        </>
      }
      primaryAction={
        <Button
          type="button"
          variant="brand"
          onClick={isLast ? onComplete : () => setActiveIndex(current + 1)}
        >
          {isLast ? completeLabel : nextLabel}
        </Button>
      }
      secondaryAction={
        <>
          {current > 0 && (
            <Button type="button" variant="outline" onClick={() => setActiveIndex(current - 1)}>
              {backLabel}
            </Button>
          )}
          {onSkip && (
            <Button type="button" variant="ghost" onClick={onSkip}>
              {skipLabel}
            </Button>
          )}
        </>
      }
    />
  );
}
