import type { ArtRenderer } from "./types";

type Point = readonly [x: number, y: number];
type Point3 = readonly [x: number, y: number, z: number];

const turn = Math.PI * 2;
const ink = "#10121d";

function polygon(ctx: CanvasRenderingContext2D, points: readonly Point[]) {
  ctx.beginPath();
  for (const [x, y] of points) ctx.lineTo(x, y);
  ctx.closePath();
}

const chromeKnot: ArtRenderer = (ctx, [light, base], phase) => {
  const tilt = 0.22 + 0.21 * Math.sin(phase);
  const spin = phase;
  const count = 112;
  const pointAt = (index: number): Point3 => {
    const angle = (index * turn) / count;
    const radius = 92 + 32 * Math.cos(3 * angle);
    const x = radius * Math.cos(2 * angle + spin);
    const y = radius * Math.sin(2 * angle + spin);
    const z = 49 * Math.sin(3 * angle);
    return [
      x,
      y * Math.cos(tilt) * 0.77 - z * Math.sin(tilt),
      y * Math.sin(tilt) + z * Math.cos(tilt),
    ];
  };
  const segments = Array.from({ length: count }, (_, index) => {
    const from = pointAt(index);
    const to = pointAt(index + 1);
    return { from, to, depth: (from[2] + to[2]) / 2 };
  });
  segments.sort((a, b) => a.depth - b.depth);

  ctx.save();
  ctx.translate(260, 150);
  ctx.lineCap = "round";
  for (const { from, to, depth } of segments) {
    const thickness = 31 + depth * 0.085;
    const dx = to[0] - from[0];
    const dy = to[1] - from[1];
    const length = Math.hypot(dx, dy) || 1;
    const nx = -dy / length;
    const ny = dx / length;
    const mx = (from[0] + to[0]) / 2;
    const my = (from[1] + to[1]) / 2;
    const radius = thickness / 2;
    const gradient = ctx.createLinearGradient(
      mx - radius * nx,
      my - radius * ny,
      mx + radius * nx,
      my + radius * ny,
    );
    gradient.addColorStop(0, ink);
    gradient.addColorStop(0.14, base);
    gradient.addColorStop(0.29, light);
    gradient.addColorStop(0.39, "#faf8ff");
    gradient.addColorStop(0.48, base);
    gradient.addColorStop(0.64, ink);
    gradient.addColorStop(0.84, base);
    gradient.addColorStop(0.95, light);
    gradient.addColorStop(1, ink);
    ctx.strokeStyle = gradient;
    ctx.lineWidth = thickness;
    ctx.beginPath();
    ctx.moveTo(from[0], from[1]);
    ctx.lineTo(to[0], to[1]);
    ctx.stroke();
  }
  ctx.restore();
};

type ColorStop = readonly [offset: number, color: string];

function linearGradient(
  ctx: CanvasRenderingContext2D,
  start: Point,
  end: Point,
  stops: readonly ColorStop[],
) {
  const gradient = ctx.createLinearGradient(...start, ...end);
  for (const [offset, color] of stops) gradient.addColorStop(offset, color);
  return gradient;
}

const liquidMetal: ArtRenderer = (ctx, [light, base], phase) => {
  const drift = 10 * Math.sin(phase);

  ctx.save();
  ctx.translate(260, 150);
  ctx.rotate(-0.12 + 0.08 * Math.sin(phase));

  ctx.beginPath();
  ctx.moveTo(-167, 29);
  ctx.bezierCurveTo(-173, -6, -143, -26, -100, -30);
  ctx.bezierCurveTo(-35, -34, -38, -110, 27, -109);
  ctx.bezierCurveTo(92, -110, 83, -37, 132, -42);
  ctx.bezierCurveTo(185, -48, 176, 18, 151, 43);
  ctx.bezierCurveTo(118, 77, 66, 48, 29, 72);
  ctx.bezierCurveTo(-6, 95, -27, 103, -66, 81);
  ctx.bezierCurveTo(-106, 58, -158, 71, -167, 29);
  ctx.closePath();
  ctx.fillStyle = linearGradient(
    ctx,
    [-48 + drift, -120],
    [62 + drift, 111],
    [
      [0, ink],
      [0.1, light],
      [0.16, "#fdfaff"],
      [0.25, base],
      [0.41, ink],
      [0.58, base],
      [0.73, light],
      [0.83, base],
      [0.94, ink],
      [1, light],
    ],
  );
  ctx.fill();
  ctx.strokeStyle = light;
  ctx.globalAlpha = 0.34;
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.clip();
  ctx.globalAlpha = 1;

  ctx.beginPath();
  ctx.moveTo(-184, 32);
  ctx.bezierCurveTo(-139, 22, -89, 38, -54, 7 + drift);
  ctx.bezierCurveTo(-11, -31 + drift, 11, -68, 54, -49);
  ctx.bezierCurveTo(96, -31, 97, 7, 165, -9);
  ctx.bezierCurveTo(123, 26, 85, 7, 46, -22);
  ctx.bezierCurveTo(10, -49, -7, -3 + drift, -48, 24 + drift);
  ctx.bezierCurveTo(-102, 57, -139, 34, -184, 55);
  ctx.closePath();
  ctx.fillStyle = linearGradient(
    ctx,
    [-159, 52],
    [143, -43],
    [
      [0, "transparent"],
      [0.2, light],
      [0.43, "#fdfaff"],
      [0.59, light],
      [0.78, base],
      [0.92, light],
      [1, "transparent"],
    ],
  );
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(-141, 56);
  ctx.bezierCurveTo(-90, 45, -59, 92, -8, 79);
  ctx.bezierCurveTo(28, 70, 53, 39, 87, 41);
  ctx.bezierCurveTo(111, 42, 124, 48, 151, 40);
  ctx.bezierCurveTo(109, 66, 83, 44, 40, 72);
  ctx.bezierCurveTo(-42, 126, -80, 54, -141, 56);
  ctx.closePath();
  ctx.fillStyle = linearGradient(
    ctx,
    [-107, 79],
    [116, 43],
    [
      [0, "transparent"],
      [0.36, light],
      [0.64, "#fdfaff"],
      [1, "transparent"],
    ],
  );
  ctx.globalAlpha = 0.72;
  ctx.fill();
  ctx.restore();
};

const foldedPaper: ArtRenderer = (ctx, [light, base], phase) => {
  const sway = 5 * Math.sin(phase);

  ctx.save();
  ctx.translate(260, 150);
  ctx.rotate(-0.11 + 0.055 * Math.sin(phase));

  ctx.beginPath();
  ctx.moveTo(-172, -12);
  ctx.bezierCurveTo(-172, -65, -143, -80, -61, -104);
  ctx.bezierCurveTo(-28, -114, 5, -126, 32, -105);
  ctx.bezierCurveTo(1, -117, -29, -87, -13, -32);
  ctx.bezierCurveTo(6, 32, 36, 78, 21, 103);
  ctx.bezierCurveTo(-34, 111, -148, 128, -172, -12);
  ctx.closePath();
  ctx.fillStyle = linearGradient(
    ctx,
    [-169, -53],
    [54, 59],
    [
      [0, light],
      [0.23, light],
      [0.53, base],
      [0.81, ink],
      [1, base],
    ],
  );
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(12, -19);
  ctx.bezierCurveTo(43, -49, 81, -73, 113, -75);
  ctx.bezierCurveTo(134, -76, 158, -50, 180, 1);
  ctx.bezierCurveTo(199, 44, 170, 63, 136, 84);
  ctx.bezierCurveTo(127, 44, 97, 17, 85, -12);
  ctx.bezierCurveTo(70, -49, 83, -65, 113, -75);
  ctx.bezierCurveTo(69, -63, 42, -35, 12, -19);
  ctx.closePath();
  ctx.fillStyle = linearGradient(
    ctx,
    [102, -73],
    [149, 88],
    [
      [0, light],
      [0.32, base],
      [0.72, ink],
      [1, base],
    ],
  );
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(32, -105);
  ctx.bezierCurveTo(73, -80, 66 + sway, -11, 110, 29);
  ctx.bezierCurveTo(133, 50, 160, 58, 180, 35);
  ctx.bezierCurveTo(176, 81, 119, 99, 68, 111);
  ctx.bezierCurveTo(35, 119, 9, 111, -9, 85);
  ctx.bezierCurveTo(-37, 43, -68, -42, -45, -84);
  ctx.bezierCurveTo(-29, -115, 5, -122, 32, -105);
  ctx.closePath();
  ctx.fillStyle = linearGradient(
    ctx,
    [-41, -52],
    [148, 69],
    [
      [0, light],
      [0.24, base],
      [0.47, ink],
      [0.68, base],
      [0.95, light],
    ],
  );
  ctx.fill();
  ctx.strokeStyle = light;
  ctx.lineWidth = 1.25;
  ctx.globalAlpha = 0.6;
  ctx.stroke();
  ctx.globalAlpha = 1;

  ctx.beginPath();
  ctx.moveTo(-173, 31);
  ctx.bezierCurveTo(-154, 12, -110, -15, -79, -14);
  ctx.bezierCurveTo(-49, -13, -48, 30 + sway, -27, 72);
  ctx.bezierCurveTo(-14, 97, 0, 111, 24, 115);
  ctx.bezierCurveTo(-6, 125, -63, 120, -99, 96);
  ctx.bezierCurveTo(-132, 75, -124, 32, -150, 29);
  ctx.bezierCurveTo(-158, 28, -165, 29, -173, 31);
  ctx.closePath();
  ctx.fillStyle = linearGradient(
    ctx,
    [-143, 32],
    [-24, 105],
    [
      [0, light],
      [0.36, base],
      [0.7, ink],
      [1, base],
    ],
  );
  ctx.fill();
  ctx.strokeStyle = light;
  ctx.globalAlpha = 0.45;
  ctx.stroke();
  ctx.restore();
};

type CrystalShard = {
  readonly tip: Point;
  readonly shoulder: Point;
  readonly left: Point;
  readonly right: Point;
  readonly foot: Point;
  readonly ridge: Point;
};

const crystalShards: readonly CrystalShard[] = [
  {
    tip: [-153, -54],
    shoulder: [-64, -39],
    left: [-99, 46],
    right: [-12, 65],
    foot: [-20, 104],
    ridge: [-58, 42],
  },
  {
    tip: [125, -108],
    shoulder: [145, -65],
    left: [67, -47],
    right: [157, -8],
    foot: [68, 94],
    ridge: [102, 12],
  },
  {
    tip: [-33, -127],
    shoulder: [15, -99],
    left: [-69, -55],
    right: [58, 4],
    foot: [13, 108],
    ridge: [-11, -18],
  },
  {
    tip: [136, 2],
    shoulder: [157, 36],
    left: [58, 8],
    right: [135, 79],
    foot: [44, 108],
    ridge: [77, 54],
  },
];

const facetedCrystal: ArtRenderer = (ctx, [light, base], phase) => {
  const reflection = 18 * Math.sin(phase);
  ctx.save();
  ctx.translate(260, 150);
  ctx.rotate(-0.085 + 0.07 * Math.sin(phase));

  for (const { tip, shoulder, left, right, foot, ridge } of crystalShards) {
    polygon(ctx, [tip, shoulder, right, foot, left]);
    ctx.fillStyle = base;
    ctx.fill();

    polygon(ctx, [tip, left, foot, ridge]);
    ctx.fillStyle = linearGradient(
      ctx,
      tip,
      [foot[0] - 55 + reflection, foot[1]],
      [
        [0, light],
        [0.21, base],
        [0.45, ink],
        [0.72, base],
        [1, light],
      ],
    );
    ctx.fill();

    polygon(ctx, [tip, shoulder, right, ridge]);
    ctx.fillStyle = linearGradient(ctx, [tip[0] + reflection, tip[1]], right, [
      [0, "#f9f8ff"],
      [0.27, light],
      [0.58, base],
      [0.78, light],
      [1, base],
    ]);
    ctx.fill();

    polygon(ctx, [ridge, right, foot]);
    ctx.fillStyle = linearGradient(ctx, [ridge[0] - 20, ridge[1] - 25], foot, [
      [0, light],
      [0.18, base],
      [0.55, ink],
      [1, base],
    ]);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(...tip);
    ctx.lineTo(...ridge);
    ctx.lineTo(...foot);
    ctx.strokeStyle = linearGradient(ctx, tip, foot, [
      [0, light],
      [0.41, "transparent"],
      [0.62, light],
      [1, "transparent"],
    ]);
    ctx.lineWidth = 1.25;
    ctx.stroke();
  }
  ctx.restore();
};

const isometricStacks: ArtRenderer = (ctx, [light, base], phase) => {
  ctx.save();
  ctx.translate(260, 184);
  const columns = 5;
  const rows = 4;
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const x = 42 * (column - row - 0.5);
      const y = 17 * (column + row - 3.5);
      const wave = phase + column * 1.15 + row * 0.72;
      const height = 13 + 84 * ((Math.sin(wave) + 1) / 2) ** 2;
      const top = y - height;
      const north: Point = [x, top - 13];
      const east: Point = [x + 34, top];
      const south: Point = [x, top + 13];
      const west: Point = [x - 34, top];
      const bottom: Point = [x, y + 13];

      polygon(ctx, [west, south, bottom, [x - 34, y]]);
      const leftWall = ctx.createLinearGradient(0, top, 0, y + 13);
      leftWall.addColorStop(0, base);
      leftWall.addColorStop(1, ink);
      ctx.fillStyle = leftWall;
      ctx.fill();
      polygon(ctx, [south, east, [x + 34, y], bottom]);
      ctx.fillStyle = base;
      ctx.fill();
      polygon(ctx, [south, east, [x + 34, top + height * 0.33], [x, top + 13 + height * 0.33]]);
      ctx.globalAlpha = 0.16;
      ctx.fillStyle = light;
      ctx.fill();
      ctx.globalAlpha = 1;
      polygon(ctx, [north, east, south, west]);
      ctx.fillStyle = light;
      ctx.fill();
      ctx.strokeStyle = ink;
      ctx.globalAlpha = 0.22;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
  }
  ctx.restore();
};

export const opticalPatterns = {
  "chrome-knot": chromeKnot,
  "liquid-metal": liquidMetal,
  "folded-paper": foldedPaper,
  "faceted-crystal": facetedCrystal,
  "isometric-stacks": isometricStacks,
} satisfies Record<string, ArtRenderer>;
