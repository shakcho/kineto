export const abstractArtVariants = [
  "ribbon",
  "wave",
  "orbit",
  "contours",
  "constellation",
  "chrome-knot",
  "liquid-metal",
  "folded-paper",
  "faceted-crystal",
  "isometric-stacks",
  "grainy-blur",
  "aurora",
  "ink-cloud",
  "eclipse",
  "light-leak",
  "halftone",
  "prism-light",
  "dune",
  "marble-ink",
  "solar-flare",
] as const;

export type AbstractArtVariant = (typeof abstractArtVariants)[number];

export type ArtColors = readonly [highlight: string, base: string];

export type ArtRenderer = (
  context: CanvasRenderingContext2D,
  colors: ArtColors,
  phase: number,
) => void;
