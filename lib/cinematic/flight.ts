import { clamp, lerp, smooth } from "./math";

/** A flight path: `[progress, x, y]` control points in CSS pixels. */
export type Path = readonly (readonly [number, number, number])[];

const { cos, sin, max, min } = Math;

const PLANE_MODEL = [
  [83, 0, 0],
  [-61, -42, -1],
  [-39, -5, -1],
  [-42, 0, 25],
  [-39, 5, 0],
  [-64, 47, 1],
] as const;

const PLANE_FACES = [
  { points: [0, 5, 4], colors: ["#888", "#ffffff", "#b1b1b1"] },
  { points: [0, 4, 3], colors: ["#222", "#666", "#939393"] },
  { points: [0, 3, 2], colors: ["#444", "#777", "#aaa"] },
  { points: [0, 1, 2], colors: ["#eee", "#bbb", "#fafafa"] },
] as const;

/** Draws the folded plane with a gentle roll so its faces catch the light. */
function drawPlane(c: CanvasRenderingContext2D, time: number, x: number, y: number, scale: number, heading: number) {
  const roll = 0.38 + 0.29 * cos(time * 1.34);
  const pitch = 0.09 + 0.12 * sin(0.78 * time);
  const points = PLANE_MODEL.map(([a, b, d]) => {
    const z = d * cos(roll) + b * sin(roll);
    const factor = 420 / (420 + z * cos(pitch) - a * sin(pitch));
    return [(a * cos(pitch) + z * sin(pitch)) * factor, (b * cos(roll) - d * sin(roll)) * factor] as const;
  });
  c.save();
  c.translate(x, y);
  c.rotate(heading);
  c.scale(scale, scale);
  for (const face of PLANE_FACES) {
    const [p, q, r] = face.points.map((i) => points[i]);
    const fill = c.createLinearGradient(q[0], q[1], p[0], p[1]);
    face.colors.forEach((color, i) => fill.addColorStop(i / (face.colors.length - 1), color));
    c.beginPath();
    c.moveTo(p[0], p[1]);
    c.lineTo(q[0], q[1]);
    c.lineTo(r[0], r[1]);
    c.closePath();
    c.fillStyle = fill;
    c.fill();
    c.strokeStyle = "#ffffff7d";
    c.lineWidth = 0.65;
    c.stroke();
  }
  c.restore();
}

/** Catmull-Rom position along a path. */
function sample(path: Path, t: number): [number, number] {
  let i = 0;
  while (i < path.length - 2 && t > path[i + 1][0]) i++;
  const a = path[max(0, i - 1)];
  const b = path[i];
  const d = path[i + 1];
  const f = path[min(i + 2, path.length - 1)];
  const q = clamp((t - b[0]) / (d[0] - b[0]));
  const axis = (j: 1 | 2) =>
    0.5 *
    (2 * b[j] +
      (-a[j] + d[j]) * q +
      (2 * a[j] - 5 * b[j] + 4 * d[j] - f[j]) * q * q +
      (-a[j] + 3 * b[j] - 3 * d[j] + f[j]) * q * q * q);
  return [axis(1), axis(2)];
}

type FlightOptions = { progress: number; scale: number; alpha: number; time: number; fullTrail: boolean };

export function drawFlight(c: CanvasRenderingContext2D, path: Path, options: FlightOptions) {
  const p = clamp(options.progress);
  const [x, y] = sample(path, p);
  const [ax, ay] = sample(path, p - 0.003);
  const [bx, by] = sample(path, p + 0.003);
  c.save();
  c.globalAlpha = options.alpha;
  c.strokeStyle = "#ffffff8a";
  c.lineWidth = 1.25;
  c.lineCap = "round";
  c.setLineDash([2, 7]);
  c.lineDashOffset = -options.time * 16;
  c.beginPath();
  const first = options.fullTrail ? 0 : max(0, p - 0.3);
  for (let i = 0; i <= 90; i++) c.lineTo(...sample(path, lerp(first, p, i / 90)));
  c.stroke();
  c.setLineDash([]);
  c.globalAlpha *= 1 - smooth(0.97, 1, p);
  drawPlane(c, options.time, x, y, options.scale, Math.atan2(by - ay, bx - ax) - 0.18);
  c.restore();
}

export type Particle = readonly [number, number, number, number];

export function createParticles(count = 76): Particle[] {
  return Array.from({ length: count }, () => [Math.random(), Math.random(), Math.random(), Math.random()] as const);
}

export function drawDust(
  c: CanvasRenderingContext2D,
  particles: readonly Particle[],
  { width, height, time, alpha }: { width: number; height: number; time: number; alpha: number },
) {
  c.fillStyle = "#fff";
  for (const [x, y, depth, brightness] of particles) {
    c.globalAlpha = alpha * (0.045 + 0.24 * brightness ** 3) * (0.55 + 0.45 * sin(depth * 60 + time));
    c.beginPath();
    c.arc(
      ((x + time * 0.006 * depth) % 1) * width,
      ((((y - time * 0.008 * (depth + 1)) % 1) + 1) % 1) * height,
      0.35 + 1.9 * depth * depth,
      0,
      Math.PI * 2,
    );
    c.fill();
  }
  c.globalAlpha = 1;
}

/** Studio flight, measured on the 1600 x 730 film frame. The last point is replaced by the live button. */
const STUDIO_POINTS: Path = [
  [0, 75, 702],
  [0.13, 194, 600],
  [0.29, 486, 544],
  [0.4, 661, 402],
  [0.56, 943, 405],
  [0.71, 1237, 341],
  [0.79, 1310, 228],
  [0.85, 1251, 192],
  [0.91, 1230, 243],
  [0.974, 1382, 140],
];

type Target = { x: number; y: number };

export function studioPath(w: number, h: number, { x, y }: Target, portrait: boolean): Path {
  if (portrait)
    return [
      [0, 10, 0.55 * h],
      [0.26, 0.18 * w, 0.41 * h],
      [0.56, 0.6 * w, 0.39 * h],
      [0.8, 0.88 * w, 0.24 * h],
      [1, x, y],
    ];
  return [...STUDIO_POINTS.map(([t, X, Y]) => [t, (X * w) / 1600, (Y * h) / 730] as const), [1, x, y]];
}

export function contactPath(w: number, h: number, { x, y }: Target, portrait: boolean): Path {
  if (portrait)
    return [
      [0, 0, h * 0.4],
      [0.3, w * 0.3, h * 0.48],
      [0.48, w * 0.4, h * 0.55],
      [0.84, w * 0.08, h * 0.61],
      [1, x, y],
    ];
  return [
    [0, w * 0.05, h * 0.7],
    [0.16, w * 0.19, h * 0.745],
    [0.34, w * 0.39, h * 0.675],
    [0.53, w * 0.45, h * 0.48],
    [0.68, w * 0.41, h * 0.42],
    [0.8, w * 0.41, h * 0.515],
    [1, x, y],
  ];
}
