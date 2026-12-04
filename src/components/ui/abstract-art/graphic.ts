import type { ArtRenderer } from "./types";

const fullTurn = Math.PI * 2;

const halftone: ArtRenderer = (ctx, [highlight, base], phase) => {
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 520, 300);

  const centerX = 260 + 78 * Math.cos(phase);
  const centerY = 150 + 38 * Math.sin(phase);
  ctx.fillStyle = highlight;
  ctx.beginPath();
  for (let row = -1; row <= 25; row += 1) {
    const y = row * 12;
    for (let column = -1; column <= 44; column += 1) {
      const x = column * 12 + (row % 2) * 6;
      const sweep = (x - centerX) * 0.014 + (y - centerY) * 0.021;
      const distance = Math.hypot((x - centerX) * 0.76, y - centerY);
      const density = Math.max(0, 1 - distance / 245);
      const radius = 0.65 + density * (2.1 + 2.9 * Math.cos(sweep) ** 2);
      ctx.moveTo(x + radius, y);
      ctx.arc(x, y, radius, 0, fullTurn);
    }
  }
  ctx.fill();
};

const prismLight: ArtRenderer = (ctx, [highlight, base], phase) => {
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 520, 300);

  const apexX = 211 + 9 * Math.sin(phase);
  const apexY = 125 + 12 * Math.cos(phase);
  const light = ctx.createRadialGradient(apexX, apexY, 1, apexX, apexY, 154);
  light.addColorStop(0, highlight);
  light.addColorStop(1, "transparent");
  ctx.save();
  ctx.globalAlpha = 0.27;
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, 520, 300);

  const entry = ctx.createLinearGradient(0, 200, apexX, apexY);
  entry.addColorStop(0, "transparent");
  entry.addColorStop(1, highlight);
  ctx.globalAlpha = 0.92;
  ctx.fillStyle = entry;
  ctx.beginPath();
  ctx.moveTo(-15, 193);
  ctx.lineTo(apexX, apexY - 2);
  ctx.lineTo(apexX + 1, apexY + 2);
  ctx.lineTo(-15, 214);
  ctx.fill();

  const spectrum = ["#b79aff", "#80a9ff", "#71e1ed", "#bde993", "#ffdf83", "#ff9d8d"];
  for (const [index, color] of spectrum.entries()) {
    const spread = 74 + 8 * Math.sin(phase + 0.45);
    const endY = 78 + (index * spread) / 3 + 14 * Math.sin(phase);
    const beam = ctx.createLinearGradient(apexX, apexY, 546, endY);
    beam.addColorStop(0, highlight);
    beam.addColorStop(0.36, color);
    beam.addColorStop(1, "transparent");
    ctx.globalAlpha = 0.53;
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(apexX + index * 2, apexY + index * 1.7);
    ctx.lineTo(546, endY);
    ctx.lineTo(552, endY + spread / 3 + 7);
    ctx.fill();

    ctx.globalAlpha = 0.58;
    ctx.strokeStyle = beam;
    ctx.lineWidth = 0.65;
    ctx.beginPath();
    ctx.moveTo(apexX + index * 2, apexY + index * 1.7);
    ctx.lineTo(546, endY + 2);
    ctx.stroke();
  }

  ctx.globalAlpha = 0.43;
  ctx.strokeStyle = highlight;
  ctx.lineWidth = 0.75;
  ctx.beginPath();
  ctx.moveTo(apexX - 54, apexY + 81);
  ctx.lineTo(apexX - 4, apexY - 63);
  ctx.lineTo(apexX + 80, apexY + 38);
  ctx.closePath();
  ctx.stroke();
  ctx.restore();
};

const dune: ArtRenderer = (ctx, [highlight, base], phase) => {
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 520, 300);

  const sky = ctx.createRadialGradient(369, 97, 6, 369, 97, 220);
  sky.addColorStop(0, highlight);
  sky.addColorStop(1, "transparent");
  ctx.save();
  ctx.globalAlpha = 0.21;
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 520, 300);

  const ridges = [
    { left: 174, first: 201, second: 75, right: 140, opacity: 0.26 },
    { left: 126, first: 94, second: 262, right: 116, opacity: 0.4 },
    { left: 201, first: 115, second: 282, right: 168, opacity: 0.56 },
    { left: 245, first: 287, second: 95, right: 193, opacity: 0.73 },
    { left: 224, first: 169, second: 303, right: 264, opacity: 0.9 },
  ];
  for (const [index, ridge] of ridges.entries()) {
    const drift = 13 * Math.sin(phase + index * 0.7);
    const sand = ctx.createLinearGradient(100, ridge.first, 270, 313);
    sand.addColorStop(0, highlight);
    sand.addColorStop(1, base);
    ctx.globalAlpha = 1;
    ctx.fillStyle = base;
    ctx.beginPath();
    ctx.moveTo(-20, ridge.left + drift);
    ctx.bezierCurveTo(150 + drift * 2, ridge.first, 335, ridge.second + drift, 540, ridge.right);
    ctx.lineTo(540, 310);
    ctx.lineTo(-20, 310);
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = ridge.opacity;
    ctx.fillStyle = sand;
    ctx.fill();

    ctx.globalAlpha = ridge.opacity * 0.82;
    ctx.strokeStyle = highlight;
    ctx.lineWidth = 0.75;
    ctx.beginPath();
    ctx.moveTo(-20, ridge.left + drift);
    ctx.bezierCurveTo(150 + drift * 2, ridge.first, 335, ridge.second + drift, 540, ridge.right);
    ctx.stroke();
  }
  ctx.restore();
};

const marbleInk: ArtRenderer = (ctx, [highlight, base], phase) => {
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 520, 300);

  const wash = ctx.createLinearGradient(0, 0, 500, 265);
  wash.addColorStop(0, highlight);
  wash.addColorStop(0.25, base);
  wash.addColorStop(0.64, highlight);
  wash.addColorStop(1, base);
  ctx.save();
  ctx.globalAlpha = 0.25;
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, 520, 300);

  const drift = 0.38 * Math.sin(phase);
  const depth = 0.18 * Math.cos(phase);
  const ink = ctx.createLinearGradient(20, 220, 505, 30);
  ink.addColorStop(0, base);
  ink.addColorStop(0.2, highlight);
  ink.addColorStop(0.53, highlight);
  ink.addColorStop(0.72, base);
  ink.addColorStop(1, highlight);
  for (let line = 0; line < 84; line += 1) {
    const band = line / 83;
    const offset = band * 426 - 213 + 16 * Math.sin(band * 29);
    const density = 0.5 + 0.5 * Math.sin(line * 1.73 + Math.cos(line * 0.39));
    ctx.strokeStyle = line % 9 < 2 ? base : ink;
    ctx.globalAlpha = 0.18 + density * 0.66;
    ctx.lineWidth = line % 13 === 0 ? 5.2 : 0.6 + density * 1.5;
    ctx.beginPath();
    for (let sample = 0; sample <= 68; sample += 1) {
      const x = sample * 8 - 12;
      const t = x / 520;
      const shoulder = Math.exp(-(((t - 0.51) * 3.5) ** 2));
      const y =
        220 -
        t * 146 +
        offset * (1 - 0.63 * shoulder) +
        70 * Math.sin(t * 7.9 + band * 4.6 + drift) +
        31 * shoulder * Math.sin(t * 16 + band * 6.4 - depth);
      if (sample === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.restore();
};

const solarFlare: ArtRenderer = (ctx, [highlight, base], phase) => {
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 520, 300);

  ctx.save();
  const centerX = 172 + 14 * Math.sin(phase);
  const centerY = 420 + 9 * Math.cos(phase);
  const halo = ctx.createRadialGradient(centerX, centerY, 195, centerX, centerY, 415);
  halo.addColorStop(0, base);
  halo.addColorStop(0.34, highlight);
  halo.addColorStop(1, "transparent");
  ctx.globalAlpha = 0.23;
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, 520, 300);

  const corona = ctx.createLinearGradient(25, 297, 451, 66);
  corona.addColorStop(0, "transparent");
  corona.addColorStop(0.31, highlight);
  corona.addColorStop(0.63, highlight);
  corona.addColorStop(1, "transparent");
  ctx.strokeStyle = corona;
  ctx.lineCap = "round";
  for (let index = 0; index < 29; index += 1) {
    const band = index / 28;
    const drift = Math.sin(phase + band * 3);
    const radius = 221 + band ** 1.7 * 117 + 2.5 * drift;
    ctx.globalAlpha = (1 - band) * (index % 6 === 0 ? 0.83 : 0.24) + 0.06;
    ctx.lineWidth = index % 6 === 0 ? 2.4 - band : 0.66;
    ctx.beginPath();
    ctx.ellipse(
      centerX + band * 35,
      centerY,
      radius * 1.13,
      radius,
      0.14,
      -2.73 + band * 0.48,
      -0.31 - band * 0.65,
    );
    ctx.stroke();
  }

  ctx.fillStyle = highlight;
  for (let index = 0; index < 160; index += 1) {
    const distance = (index * 0.61803398875) % 1;
    const position = (index * 0.75487766625) % 1;
    const angle = -2.53 + position * 1.99 + Math.sin(phase + index) * 0.014;
    const radius = 225 + distance ** 1.8 * 151;
    const x = centerX + Math.cos(angle) * radius * 1.14;
    const y = centerY + Math.sin(angle) * radius;
    ctx.globalAlpha = (1 - distance) * (0.24 + 0.2 * Math.cos(phase + index * 0.84));
    ctx.beginPath();
    ctx.arc(x, y, index % 11 === 0 ? 1.55 : 0.61, 0, fullTurn);
    ctx.fill();
  }
  ctx.restore();
};

export const graphicPatterns = {
  halftone,
  "prism-light": prismLight,
  dune,
  "marble-ink": marbleInk,
  "solar-flare": solarFlare,
} satisfies Record<string, ArtRenderer>;
