"use client";

import { useId, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion, type HTMLMotionProps } from "motion/react";

import { Button } from "@/components/ui/button";
import { Title } from "@/components/ui/typography";
import { cn } from "@/lib/cn";
import { fadeUp, spring, staggerContainer, tween } from "@/lib/motion-presets";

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
      {visual != null && (
        <motion.div data-slot="onboarding-visual" variants={fadeUp} className="w-full min-w-0">
          {visual}
        </motion.div>
      )}
      <motion.div data-slot="onboarding-copy" variants={fadeUp} className="grid max-w-md gap-3">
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
        data-slot="onboarding-actions"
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
  const [{ activeIndex, direction }, setStep] = useState({ activeIndex: 0, direction: 1 });
  const reduceMotion = useReducedMotion();
  const current = Math.min(activeIndex, steps.length - 1);
  const step = steps[current] ?? steps[0];
  const isLast = current === steps.length - 1;

  return (
    <OnboardingSplash
      {...props}
      title={step.title}
      visual={
        reduceMotion ? (
          step.visual
        ) : (
          <AnimatePresence mode="wait" initial={false} custom={direction}>
            {step.visual != null && (
              <motion.div
                key={current}
                custom={direction}
                variants={visualTransition}
                initial="enter"
                animate="present"
                exit="exit"
              >
                {step.visual}
              </motion.div>
            )}
          </AnimatePresence>
        )
      }
      description={
        steps.length === 1 ? (
          step.description
        ) : (
          <>
            {step.description}
            <span aria-hidden className="mt-4 flex gap-1.5">
              {steps.map((_, index) => (
                <span
                  key={index}
                  className={cn(
                    "h-1 rounded-full",
                    index === current ? "w-6 bg-brand" : "w-2 bg-border",
                  )}
                />
              ))}
            </span>
            <p aria-live="polite" aria-atomic="true" className="mt-2 text-xs tabular-nums">
              Step {current + 1} of {steps.length}
            </p>
          </>
        )
      }
      primaryAction={
        <Button
          type="button"
          variant="brand"
          onClick={isLast ? onComplete : () => setStep({ activeIndex: current + 1, direction: 1 })}
        >
          {isLast ? completeLabel : nextLabel}
        </Button>
      }
      secondaryAction={
        <>
          {current > 0 && (
            <Button
              type="button"
              variant="outline"
              onClick={() => setStep({ activeIndex: current - 1, direction: -1 })}
            >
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

const visualTransition = {
  enter: (direction: number) => ({ opacity: 0, x: direction * 20, scale: 0.98 }),
  present: { opacity: 1, x: 0, scale: 1, transition: spring.soft },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction * -12,
    scale: 0.99,
    transition: { ...tween.quick, duration: 0.14 },
  }),
};
