"use client";

import { useState } from "react";
import { ArrowRight, Check, CircleDot, Layers3 } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { Button } from "@/components/ui/button";
import { OnboardingFlow, OnboardingSplash } from "@/components/ui/onboarding-splash";
import { spring } from "@/lib/motion-presets";

const splashLayout = [
  "overflow-hidden gap-0 p-0 text-start shadow-lift sm:p-0",
  "[&>[data-slot=onboarding-copy]]:w-full [&>[data-slot=onboarding-copy]]:max-w-none",
  "[&>[data-slot=onboarding-copy]]:px-6 [&>[data-slot=onboarding-copy]]:pt-7",
  "[&>[data-slot=onboarding-actions]]:w-full [&>[data-slot=onboarding-actions]]:justify-start",
  "[&>[data-slot=onboarding-actions]]:px-6 [&>[data-slot=onboarding-actions]]:pt-5 [&>[data-slot=onboarding-actions]]:pb-6",
  "sm:[&>[data-slot=onboarding-copy]]:px-9 sm:[&>[data-slot=onboarding-actions]]:px-9",
].join(" ");

const projects = [
  { name: "Website refresh", state: "In progress", icon: CircleDot, color: "text-brand" },
  { name: "Release notes", state: "Ready", icon: Check, color: "text-success" },
  {
    name: "Customer interviews",
    state: "Planned",
    icon: CircleDot,
    color: "text-muted-foreground",
  },
];

const people = [
  {
    name: "Maya Chen",
    initials: "MC",
    update: "Moved Website refresh to In progress",
    color: "bg-brand/15 text-brand",
  },
  {
    name: "Noah Brooks",
    initials: "NB",
    update: "Completed Release notes",
    color: "bg-success/15 text-success",
  },
  {
    name: "Sam Rivera",
    initials: "SR",
    update: "Joined the workspace",
    color: "bg-info/15 text-info",
  },
];

function WorkspacePreview({ view }: { view: "projects" | "activity" }) {
  const reduced = useReducedMotion();
  return (
    <div
      aria-hidden
      className="relative grid aspect-[2/1] min-h-56 grid-cols-[minmax(0,1fr)] place-items-center overflow-hidden border-b border-border bg-muted/70 px-5 pt-5 sm:px-10"
    >
      <div className="absolute inset-0 bg-dots opacity-50" />
      <div className="absolute inset-0 bg-gradient-brand-soft opacity-60" />
      <div className="relative w-full min-w-0 max-w-md overflow-hidden rounded-xl border border-border bg-card text-left shadow-lift">
        <div className="flex items-center gap-2 border-b border-border px-4 py-2.5 text-xs font-medium">
          <Layers3 className="size-4 text-brand" />
          Studio North
          <span className="ms-auto text-muted-foreground">
            {view === "projects" ? "Projects" : "Activity"}
          </span>
        </div>
        <div className="grid gap-1 px-3 py-2 sm:px-4">
          {view === "projects"
            ? projects.map(({ name, state, icon: Icon, color }, index) => (
                <motion.div
                  key={name}
                  className="flex items-center gap-2 rounded-md bg-muted/55 px-2.5 py-2 text-xs"
                  initial={reduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...spring.snappy, delay: index * 0.055 }}
                >
                  <Icon className={`size-3.5 shrink-0 ${color}`} />
                  <span className="truncate font-medium">{name}</span>
                  <span className="ms-auto shrink-0 text-[10px] text-muted-foreground">
                    {state}
                  </span>
                </motion.div>
              ))
            : people.map(({ name, initials, update, color }, index) => (
                <motion.div
                  key={name}
                  className="flex items-center gap-2 rounded-md bg-muted/55 px-2.5 py-1.5 text-xs"
                  initial={reduced ? false : { opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ ...spring.snappy, delay: index * 0.055 }}
                >
                  <span
                    className={`grid size-7 shrink-0 place-items-center rounded-full text-[9px] font-semibold ${color}`}
                  >
                    {initials}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate font-medium">{name}</span>
                    <span className="block truncate text-[10px] text-muted-foreground">
                      {update}
                    </span>
                  </span>
                </motion.div>
              ))}
        </div>
      </div>
    </div>
  );
}

const steps = [
  {
    title: "See your work in one place",
    description: "Track what’s planned, what’s moving, and what’s ready to ship.",
    visual: <WorkspacePreview view="projects" />,
  },
  {
    title: "Bring your team along",
    description: "Follow project updates as teammates move work forward.",
    visual: <WorkspacePreview view="activity" />,
  },
] as const;

export function OnboardingSplashDemo() {
  const [mode, setMode] = useState<"single" | "multi">("single");
  return (
    <div className="grid w-full max-w-xl gap-4">
      <div role="group" aria-label="Preview mode" className="flex flex-wrap gap-2">
        <Button
          type="button"
          size="sm"
          variant={mode === "single" ? "secondary" : "ghost"}
          aria-pressed={mode === "single"}
          onClick={() => setMode("single")}
        >
          Single screen
        </Button>
        <Button
          type="button"
          size="sm"
          variant={mode === "multi" ? "secondary" : "ghost"}
          aria-pressed={mode === "multi"}
          onClick={() => setMode("multi")}
        >
          Multiple screens
        </Button>
      </div>
      <OnboardingPreview key={mode} mode={mode} />
    </div>
  );
}

function OnboardingPreview({ mode }: { mode: "single" | "multi" }) {
  const [destination, setDestination] = useState<"setup" | "workspace" | null>(null);

  if (destination) {
    return (
      <OnboardingSplash
        className={splashLayout}
        headingAs="h3"
        title={destination === "setup" ? "Workspace setup started." : "Opened the workspace."}
        description={
          <span role="status" className="sr-only">
            {destination === "setup" ? "Workspace setup started." : "Opened the workspace."}
          </span>
        }
        visual={<WorkspacePreview view="projects" />}
        primaryAction={
          <Button variant="outline" onClick={() => setDestination(null)}>
            Reset preview
          </Button>
        }
      />
    );
  }

  if (mode === "multi") {
    return (
      <OnboardingFlow
        className={splashLayout}
        headingAs="h3"
        steps={steps}
        completeLabel="Open workspace"
        onComplete={() => setDestination("workspace")}
        onSkip={() => setDestination("workspace")}
      />
    );
  }

  return (
    <OnboardingSplash
      className={splashLayout}
      headingAs="h3"
      title="Welcome to your workspace"
      description="Set up a space for your projects and invite your team when you’re ready."
      visual={<WorkspacePreview view="projects" />}
      primaryAction={
        <Button variant="brand" onClick={() => setDestination("setup")}>
          Get started <ArrowRight aria-hidden />
        </Button>
      }
      secondaryAction={
        <Button variant="ghost" onClick={() => setDestination("workspace")}>
          Skip for now
        </Button>
      }
    />
  );
}
