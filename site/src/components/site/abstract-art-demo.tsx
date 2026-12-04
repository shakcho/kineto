"use client";

import { useState } from "react";

import {
  AbstractArt,
  abstractArtVariants,
  type AbstractArtVariant,
} from "@/components/ui/abstract-art";
import { Button } from "@/components/ui/button";

const palettes = {
  ribbon: ["#eda0ff", "#7a4df8"],
  wave: ["#ffe1ac", "#e86a61"],
  orbit: ["#a6ffeb", "#0b9eac"],
  contours: ["#e5ffad", "#3fada9"],
  constellation: ["#fffbea", "#7692eb"],
  "chrome-knot": ["#e9fcff", "#6879f6"],
  "liquid-metal": ["#d5fff2", "#5368bb"],
  "folded-paper": ["#fff0cf", "#d86628"],
  "faceted-crystal": ["#e7f9ff", "#7351e2"],
  "isometric-stacks": ["#bdf5e5", "#4584db"],
  "grainy-blur": ["#ffd5ab", "#a14fb5"],
  aurora: ["#c3ffac", "#59adf4"],
  "ink-cloud": ["#ffbabc", "#7849ad"],
  eclipse: ["#ffedba", "#be586f"],
  "light-leak": ["#ffe9b8", "#f57559"],
  halftone: ["#fdf0a2", "#ec648f"],
  "prism-light": ["#ccfdff", "#746aff"],
  dune: ["#fbe2ab", "#b95c52"],
  "marble-ink": ["#fce7cb", "#46686b"],
  "solar-flare": ["#fff2bc", "#ee584a"],
} satisfies Record<AbstractArtVariant, readonly [string, string]>;

function variantName(variant: AbstractArtVariant) {
  return variant.replaceAll("-", " ");
}

export function AbstractArtDemo() {
  const [animated, setAnimated] = useState(true);
  const [variant, setVariant] = useState<AbstractArtVariant>("ribbon");
  const name = variantName(variant);

  return (
    <div className="w-full max-w-4xl space-y-4">
      <div className="overflow-hidden rounded-xl border border-border">
        <AbstractArt
          animated={animated}
          variant={variant}
          colors={palettes[variant]}
          className="aspect-[16/9] bg-[#151322]"
          label={`${name} abstract art`}
        />
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
          <p className="text-sm font-semibold capitalize">{name}</p>
          <Button size="sm" variant="outline" onClick={() => setAnimated(!animated)}>
            {animated ? "Pause animation" : "Play animation"}
          </Button>
        </div>
      </div>

      <div
        role="group"
        aria-label="Art patterns"
        className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4"
      >
        {abstractArtVariants.map((option) => (
          <button
            type="button"
            key={option}
            aria-pressed={option === variant}
            onClick={() => setVariant(option)}
            className="overflow-hidden rounded-lg border border-border text-start hover:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-pressed:border-brand aria-pressed:ring-1 aria-pressed:ring-brand"
          >
            <AbstractArt variant={option} colors={palettes[option]} className="bg-[#151322]" />
            <span className="block px-3 py-2 text-xs font-medium capitalize">
              {variantName(option)}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
