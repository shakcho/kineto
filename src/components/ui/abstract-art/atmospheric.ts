import type { ArtRenderer } from "./types";

const width = 520;
const height = 300;

let grain: HTMLCanvasElement | undefined;

function printGrain(ctx: CanvasRenderingContext2D, opacity: number) {
  if (!grain) {
    const tile = ctx.canvas.ownerDocument.createElement("canvas");
    tile.width = width;
    tile.height = height;
    const texture = tile.getContext("2d");
    if (!texture) return;

    const pixels = texture.createImageData(width, height);
    let seed = 0x93d45;
    for (let offset = 0; offset < pixels.data.length; offset += 4) {
      seed ^= seed << 13;
      seed ^= seed >>> 17;
      seed ^= seed << 5;
      const value = (seed & 1) * 255;
      pixels.data[offset] = value;
      pixels.data[offset + 1] = value;
      pixels.data[offset + 2] = value;
      pixels.data[offset + 3] = (seed >>> 8) & 63;
    }
    texture.putImageData(pixels, 0, 0);
    grain = tile;
  }

  ctx.save();
  ctx.globalAlpha = opacity;
  ctx.drawImage(grain, 0, 0, width, height);
  ctx.restore();
}

function fill(ctx: CanvasRenderingContext2D, paint: string | CanvasGradient) {
  ctx.fillStyle = paint;
  ctx.fillRect(0, 0, width, height);
}

function glow(
  ctx: CanvasRenderingContext2D,
  color: string,
  x: number,
  y: number,
  radiusX: number,
  radiusY: number,
  angle: number,
  opacity: number,
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(radiusX, radiusY);
  ctx.globalAlpha = opacity;
  const light = ctx.createRadialGradient(0, 0, 0.04, 0, 0, 1);
  light.addColorStop(0, color);
  light.addColorStop(1, "transparent");
  ctx.fillStyle = light;
  ctx.fillRect(-1, -1, 2, 2);
  ctx.restore();
}

const grainyBlur: ArtRenderer = (ctx, [highlight, base], phase) => {
  fill(ctx, base);
  const sweep = phase + 0.5;

  glow(
    ctx,
    highlight,
    117 + 33 * Math.cos(sweep),
    248 + 20 * Math.sin(sweep),
    336,
    145,
    -0.51,
    0.98,
  );
  glow(
    ctx,
    highlight,
    440 + 26 * Math.sin(sweep),
    15 + 29 * Math.cos(sweep),
    210,
    154,
    -0.32,
    0.87,
  );
  glow(ctx, base, 296 + 32 * Math.cos(sweep), 173 + 21 * Math.sin(sweep), 231, 60, -0.53, 0.8);
  glow(ctx, highlight, 469 + 20 * Math.cos(sweep), 326, 238, 99, 0.26, 0.47);

  printGrain(ctx, 0.76);
};

const aurora: ArtRenderer = (ctx, [highlight, base], phase) => {
  fill(ctx, base);
  glow(ctx, highlight, 263, 37 + 18 * Math.sin(phase), 345, 116, 0, 0.28);

  const curtain = ctx.createLinearGradient(0, 36, 0, 255);
  curtain.addColorStop(0, "transparent");
  curtain.addColorStop(0.42, highlight);
  curtain.addColorStop(0.69, highlight);
  curtain.addColorStop(1, "transparent");

  ctx.save();
  ctx.strokeStyle = curtain;
  ctx.lineCap = "round";
  for (let fold = 0; fold < 55; fold += 1) {
    const offset = fold / 54;
    ctx.globalAlpha = 0.04 + 0.19 * Math.sin(offset * Math.PI);
    ctx.lineWidth = 1 + 3.7 * Math.sin(offset * Math.PI);
    ctx.beginPath();
    for (let x = -12; x <= width + 12; x += 6) {
      const y =
        95 +
        30 * Math.sin(x / 85 + phase) +
        13 * Math.cos(x / 46 - phase) +
        offset * (54 + 33 * Math.sin(x / 115 + phase));
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.restore();

  glow(ctx, base, 242, 267, 320, 97, 0.05, 0.54);
  printGrain(ctx, 0.46);
};

const inkCloud: ArtRenderer = (ctx, [highlight, base], phase) => {
  fill(ctx, highlight);
  const current = phase + 1.2;
  for (let plume = 0; plume < 12; plume += 1) {
    const offset = plume / 11;
    const x = 22 + offset * 484 + 16 * Math.cos(offset * 12 + current);
    const y = 338 - offset * 345 + 20 * Math.sin(offset * 11 + current);
    const radius = 53 + 49 * Math.sin(offset * Math.PI);
    glow(ctx, base, x, y, radius, radius * 1.5, 0.62, 0.85);
    glow(ctx, base, x + 31, y + 47, radius * 0.85, radius, 0.6, 0.72);
  }
  glow(ctx, highlight, 198 + 23 * Math.sin(current), 53, 132, 85, 0.5, 0.52);
  glow(ctx, base, 437, 271, 170, 102, -0.2, 0.36);
  printGrain(ctx, 0.65);
};

const eclipse: ArtRenderer = (ctx, [highlight, base], phase) => {
  fill(ctx, base);
  const x = 275 + 24 * Math.cos(phase);
  const y = 157 + 14 * Math.sin(phase);
  const angle = phase - 2.25;

  glow(ctx, highlight, x, y, 240, 166, -0.36, 0.44);
  glow(ctx, highlight, x, y, 141, 141, 0, 0.91);
  glow(ctx, highlight, x + Math.cos(angle) * 73, y + Math.sin(angle) * 73, 98, 98, 0, 0.93);

  ctx.save();
  ctx.fillStyle = base;
  ctx.beginPath();
  ctx.arc(x, y, 77, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  glow(ctx, highlight, x + 21, y + 19, 46, 42, -0.35, 0.12);
  printGrain(ctx, 0.48);
};

const lightLeak: ArtRenderer = (ctx, [highlight, base], phase) => {
  fill(ctx, base);
  const tilt = 0.17 + 0.09 * Math.sin(phase);
  const shift = 36 * Math.cos(phase) + 12 * Math.sin(phase * 2);
  glow(ctx, highlight, 516 + shift, 83, 156, 330, tilt, 1);
  glow(ctx, highlight, 412 + shift, 187, 48, 296, tilt, 0.78);
  glow(ctx, highlight, 359 + shift, 150, 15, 239, tilt, 0.38);
  glow(ctx, highlight, -19, 312, 230, 130, 0.17, 0.54);
  glow(ctx, base, 156, 35, 205, 105, 0.12, 0.58);

  printGrain(ctx, 0.7);
};

export const atmosphericPatterns = {
  "grainy-blur": grainyBlur,
  aurora,
  "ink-cloud": inkCloud,
  eclipse,
  "light-leak": lightLeak,
} satisfies Record<string, ArtRenderer>;
