"use client";

import { useState } from "react";
import { Kanban, Layers3, Users } from "lucide-react";

import { Button } from "@/components/ui/button";
import { FeaturedIcon } from "@/components/ui/featured-icon";
import { OnboardingFlow, OnboardingSplash } from "@/components/ui/onboarding-splash";

const steps = [
  {
    title: "See your work in one place",
    description: "Organize active projects on a shared board.",
    visual: <FeaturedIcon icon={Kanban} variant="brand" size="lg" aria-hidden />,
  },
  {
    title: "Bring your team along",
    description: "Invite teammates so everyone can see what’s moving.",
    visual: <FeaturedIcon icon={Users} variant="brand" size="lg" aria-hidden />,
  },
] as const;

export function OnboardingSplashDemo() {
  const [mode, setMode] = useState<"single" | "multi">("single");
  return (
    <div className="grid w-full max-w-xl gap-4">
      <div role="group" aria-label="Preview mode" className="flex flex-wrap gap-2">
        <Button
          type="button"
          variant={mode === "single" ? "secondary" : "outline"}
          aria-pressed={mode === "single"}
          onClick={() => setMode("single")}
        >
          Single screen
        </Button>
        <Button
          type="button"
          variant={mode === "multi" ? "secondary" : "outline"}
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

  return (
    <div className="w-full max-w-xl">
      {destination ? (
        <div className="grid min-h-48 place-content-center justify-items-center gap-3">
          <p role="status">
            {destination === "setup" ? "Workspace setup started." : "Opened the workspace."}
          </p>
          <Button variant="outline" onClick={() => setDestination(null)}>
            Reset preview
          </Button>
        </div>
      ) : mode === "multi" ? (
        <OnboardingFlow
          headingAs="h3"
          steps={steps}
          completeLabel="Open workspace"
          onComplete={() => setDestination("workspace")}
          onSkip={() => setDestination("workspace")}
        />
      ) : (
        <OnboardingSplash
          headingAs="h3"
          title="Welcome to your workspace"
          description="Set up a space for your projects and invite your team when you’re ready."
          visual={<FeaturedIcon icon={Layers3} variant="brand" size="lg" aria-hidden />}
          primaryAction={
            <Button variant="brand" onClick={() => setDestination("setup")}>
              Get started
            </Button>
          }
          secondaryAction={
            <Button variant="ghost" onClick={() => setDestination("workspace")}>
              Skip for now
            </Button>
          }
        />
      )}
    </div>
  );
}
