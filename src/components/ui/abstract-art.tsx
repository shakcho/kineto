"use client";

import * as React from "react";

import { cn } from "@/lib/cn";

import { atmosphericPatterns } from "./abstract-art/atmospheric";
import { graphicPatterns } from "./abstract-art/graphic";
import { opticalPatterns } from "./abstract-art/optical";
import type { AbstractArtVariant, ArtColors, ArtRenderer } from "./abstract-art/types";

export { abstractArtVariants, type AbstractArtVariant } from "./abstract-art/types";

export interface AbstractArtProps {
  animated?: boolean;
  className?: string;
  colors?: ArtColors;
  label?: string;
  variant?: AbstractArtVariant;
}

const loopDuration = 12_000;
const frameInterval = 1000 / 30;
const artWidth = 520;
const artHeight = 300;
const defaultColors = ["#e1a4ff", "#6947f5"] satisfies [string, string];

function ribbonPoint(angle: number, across: number, fold: number) {
  const twist = 2 * angle + fold;
  const radius = across * (66 + 17 * Math.sin(angle + 0.6)) * Math.cos(twist);
  const depth = across * 92 * Math.sin(twist);
  const bow = (1 - across * across) * 18 * Math.sin(angle * 3 + 0.4);

  return {
    x: 260 + (177 + radius) * Math.cos(angle) + 0.27 * depth,
    y:
      150 +
      (67 + radius * 0.48) * Math.sin(angle) -
      30 * Math.cos(angle) +
      15 * Math.sin(2 * angle + 0.8) +
      depth * 0.86 +
      bow,
  };
}

function wavePoint(angle: number, across: number, fold: number) {
  const progress = angle / (2 * Math.PI);
  const twist = 1.5 * angle + fold;
  return {
    x: 28 + 464 * progress + across * 22 * Math.sin(twist),
    y:
      150 +
      55 * Math.sin(angle - 0.75) +
      24 * Math.sin(2 * angle + fold) +
      across * (46 + 28 * Math.cos(angle)) * Math.cos(twist),
  };
}

function orbitPoint(angle: number, across: number, fold: number) {
  const twist = 3 * angle + fold;
  const radius = 123 + across * (43 + 10 * Math.cos(twist));
  return {
    x: 260 + 1.3 * radius * Math.cos(angle) + across * 27 * Math.sin(twist),
    y: 150 + 0.72 * radius * Math.sin(angle) - 18 * Math.cos(angle) + across * 29 * Math.sin(twist),
  };
}

function drawWireframe(
  context: CanvasRenderingContext2D,
  [highlight, base]: ArtColors,
  phase: number,
  point: typeof ribbonPoint,
  closed: boolean,
) {
  const fold = 0.75 + 0.46 * Math.sin(phase);
  const gradient = context.createLinearGradient(90, 250, 432, 35);
  gradient.addColorStop(0, base);
  gradient.addColorStop(0.34, highlight);
  gradient.addColorStop(0.62, base);
  gradient.addColorStop(1, highlight);

  context.strokeStyle = gradient;
  context.lineJoin = "round";
  context.lineWidth = 0.65;

  for (let strand = 0; strand <= 48; strand++) {
    const across = (2 * strand) / 48 - 1;
    context.beginPath();
    for (let step = 0; step <= 180; step++) {
      const { x, y } = point((step * 2 * Math.PI) / 180, across, fold);
      context.lineTo(x, y);
    }
    if (closed) context.closePath();
    const edge = strand === 0 || strand === 48;
    context.globalAlpha = edge ? 0.82 : 0.32 + 0.16 * Math.abs(across);
    context.shadowColor = highlight;
    context.shadowBlur = edge ? 12 : 0;
    context.stroke();
  }

  context.lineWidth = 0.48;
  context.globalAlpha = 0.33;
  context.shadowBlur = 0;
  context.beginPath();
  const crossStrands = closed ? 124 : 125;
  for (let strand = 0; strand < crossStrands; strand++) {
    const angle = (strand * 2 * Math.PI) / 124;
    const start = point(angle, -1, fold);
    context.moveTo(start.x, start.y);
    for (let step = 1; step <= 12; step++) {
      const across = (2 * step) / 12 - 1;
      const { x, y } = point(angle, across, fold);
      context.lineTo(x, y);
    }
  }
  context.stroke();
}

function drawContours(
  context: CanvasRenderingContext2D,
  [highlight, base]: ArtColors,
  phase: number,
) {
  const gradient = context.createLinearGradient(120, 65, 410, 230);
  gradient.addColorStop(0, highlight);
  gradient.addColorStop(1, base);
  context.strokeStyle = gradient;
  context.lineWidth = 1;

  for (let ring = 0; ring < 21; ring++) {
    const radius = 24 + ring * 7;
    context.globalAlpha = 0.38 + (ring % 4 === 0 ? 0.42 : 0);
    context.beginPath();
    for (let step = 0; step <= 120; step++) {
      const angle = (step / 120) * 2 * Math.PI;
      const drift = ring * 0.13 + 0.42 * Math.sin(phase);
      const ridge = 1 + 0.2 * Math.cos(3 * angle + drift) + 0.09 * Math.sin(5 * angle - drift);
      context.lineTo(
        260 + radius * ridge * Math.cos(angle) * 1.12,
        150 + radius * ridge * Math.sin(angle) * 0.75,
      );
    }
    context.closePath();
    context.stroke();
  }
}

const stars = Array.from({ length: 36 }, (_, index) => {
  const angle = index * Math.PI * (3 - Math.sqrt(5));
  const radius = Math.sqrt((index + 0.5) / 36);
  return {
    x: 260 + 215 * radius * Math.cos(angle),
    y: 150 + 119 * radius * Math.sin(angle),
    angle,
  };
});

function drawConstellation(
  context: CanvasRenderingContext2D,
  [highlight, base]: ArtColors,
  phase: number,
) {
  const points = stars.map(({ x, y, angle }) => ({
    x: x + 9 * Math.sin(phase + angle),
    y: y + 6 * Math.cos(phase + angle),
  }));
  context.lineWidth = 0.85;
  context.strokeStyle = base;
  context.beginPath();
  for (const [index, point] of points.entries()) {
    for (const neighbor of points.slice(index + 1)) {
      if (Math.hypot(point.x - neighbor.x, point.y - neighbor.y) < 76) {
        context.moveTo(point.x, point.y);
        context.lineTo(neighbor.x, neighbor.y);
      }
    }
  }
  context.globalAlpha = 0.62;
  context.stroke();

  context.fillStyle = highlight;
  for (const [index, point] of points.entries()) {
    const accent = index % 7 === 0;
    context.globalAlpha = accent ? 0.95 : 0.55;
    context.beginPath();
    context.arc(point.x, point.y, accent ? 3 : 1.6, 0, 2 * Math.PI);
    context.fill();
  }
}

const renderers = {
  ribbon: (context, colors, phase) => drawWireframe(context, colors, phase, ribbonPoint, true),
  wave: (context, colors, phase) => drawWireframe(context, colors, phase, wavePoint, false),
  orbit: (context, colors, phase) => drawWireframe(context, colors, phase, orbitPoint, true),
  contours: drawContours,
  constellation: drawConstellation,
  ...opticalPatterns,
  ...atmosphericPatterns,
  ...graphicPatterns,
} satisfies Record<AbstractArtVariant, ArtRenderer>;

function AbstractArt({
  animated = false,
  className,
  colors = defaultColors,
  label,
  variant = "ribbon",
}: AbstractArtProps) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const phase = React.useRef(0);
  const [highlight, base] = colors;

  React.useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const paint = () => {
      context.save();
      context.resetTransform();
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.restore();

      context.save();
      context.fillStyle = defaultColors[0];
      context.fillStyle = highlight;
      const resolvedHighlight = context.fillStyle;
      context.fillStyle = defaultColors[1];
      context.fillStyle = base;
      const resolvedBase = context.fillStyle;
      renderers[variant](context, [resolvedHighlight, resolvedBase], phase.current);
      context.restore();
    };

    const resize = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;

      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      const scale = Math.max(width / artWidth, height / artHeight) * ratio;
      context.setTransform(
        scale,
        0,
        0,
        scale,
        (canvas.width - artWidth * scale) / 2,
        (canvas.height - artHeight * scale) / 2,
      );
      paint();
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    if (!animated) return () => observer.disconnect();

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let start: number | undefined;
    let lastPaint = -Infinity;
    let initialPhase = phase.current;

    const tick = (time: number) => {
      start ??= time;
      if (time - lastPaint >= frameInterval) {
        phase.current =
          initialPhase + (((time - start) % loopDuration) / loopDuration) * 2 * Math.PI;
        paint();
        lastPaint = time;
      }
      frame = window.requestAnimationFrame(tick);
    };

    const updateMotion = () => {
      window.cancelAnimationFrame(frame);
      start = undefined;
      lastPaint = -Infinity;
      if (preference.matches) {
        phase.current = 0;
        paint();
      } else {
        initialPhase = phase.current;
        frame = window.requestAnimationFrame(tick);
      }
    };

    updateMotion();
    preference.addEventListener("change", updateMotion);
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
      preference.removeEventListener("change", updateMotion);
    };
  }, [animated, highlight, base, variant]);

  return (
    <div
      className={cn("relative aspect-[26/15] w-full", className)}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" />
    </div>
  );
}

export { AbstractArt };
