export const clamp = (x: number) => Math.min(1, Math.max(0, x));

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Smoothstep of `v` between `a` and `b`. */
export function smooth(a: number, b: number, v: number) {
  const p = clamp((v - a) / (b - a));
  return p * p * (3 - 2 * p);
}
