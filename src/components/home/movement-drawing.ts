/**
 * One drawing in four states: 0 an idea, 1 a source, 2 a structured answer, 3 a finished page.
 * The same strokes are used throughout. In between, every point is on its way to its next place.
 * Group 1 is the source itself: follow it from the book into the evidence paragraph.
 */
type Point = [number, number];

const SIDE = 16;
const MARKS = 48;

/** Goes round a four-sided shape from its top left corner. `at` gives a point on each side. */
const round = (at: (side: number, t: number) => Point) =>
  Array.from({ length: SIDE * 4 }, (_, i) => at(Math.floor(i / SIDE), (i % SIDE) / SIDE));

const box = (x0: number, y0: number, x1: number, y1: number, bend: (t: number) => number = () => 0) =>
  round((side, t) => {
    if (side === 0) return [x0 + (x1 - x0) * t, y0 + bend(t)];
    if (side === 1) return [x1, y0 + bend(1) + (y1 - y0) * t];
    if (side === 2) return [x1 - (x1 - x0) * t, y1 + bend(1 - t)];
    return [x0, y1 + bend(0) - (y1 - y0) * t];
  });

/** Two pages lying open, meeting at the spine. */
const pages = (t: number) => -15 * Math.sin(Math.PI * ((t * 2) % 1)) + 9 * (1 - Math.abs(2 * t - 1)) ** 5;

const OUTLINES: Point[][] = [
  round((side, t) => {
    const a = ((-135 + 90 * (side + t)) * Math.PI) / 180;
    return [200 + 42 * Math.cos(a), 200 + 42 * Math.sin(a)];
  }),
  box(24, 104, 376, 304, pages),
  box(66, 18, 334, 386),
  box(66, 18, 334, 386),
];

/** Straight at 0, handwriting at 1. */
const wave = (i: number, seed: number) => 4.2 * Math.sin(i * 1.35 + seed) * (0.62 + 0.38 * Math.sin(i * 0.47 + seed * 2));

const line = ([x0, y0]: Point, [x1, y1]: Point, written: boolean, seed: number): Point[] =>
  Array.from({ length: MARKS }, (_, i) => {
    const t = i / (MARKS - 1);
    return [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + (written ? wave(i, seed) : 0)];
  });

/** Top left, top right, bottom right, bottom left. */
const ANGLES = [-135, -45, 45, 135];

const LINES: Point[][][] = [0, 1, 2, 3].map((state) =>
  Array.from({ length: 12 }, (_, i) => {
    const group = Math.floor(i / 3);
    const row = i % 3;
    if (state === 0) {
      // The two left groups run inwards and from the top down, as they will in the book. Nothing crosses on the way.
      const left = group === 0 || group === 3;
      const a = ((ANGLES[group] + (left ? 1 - row : row - 1) * 17) * Math.PI) / 180;
      const near: Point = [200 + 58 * Math.cos(a), 200 + 58 * Math.sin(a)];
      const reach = row === 1 ? 142 : 104;
      const far: Point = [200 + reach * Math.cos(a), 200 + reach * Math.sin(a)];
      return left ? line(far, near, false, i) : line(near, far, false, i);
    }
    const short = row === 2 ? 0.62 : 1;
    if (state === 1) {
      const x = group === 0 || group === 3 ? 50 : 222;
      const y = (group < 2 ? 138 : 220) + row * 20;
      return line([x, y], [x + 128 * short, y], false, i);
    }
    const y = 58 + group * 84 + row * 19;
    return line([92, y], [92 + 216 * short, y], state === 3, i * 1.7);
  }),
);

const clamp = (n: number) => Math.max(0, Math.min(1, n));
const close = (v: number, state: number) => clamp(1 - Math.abs(v - state) * 2.4);

/** A straight line needs only its two ends. The handwriting needs every point. */
const ends = (l: Point[]) => [l[0], l[MARKS - 1]];

const path = (a: Point[], b: Point[], t: number, shut = false) =>
  "M" +
  a.map(([x, y], i) => `${(x + (b[i][0] - x) * t).toFixed(1)} ${(y + (b[i][1] - y) * t).toFixed(1)}`).join("L") +
  (shut ? "Z" : "");

/** Everything needed to draw the picture at `v`, from 0 to 3. `clock` fills the exam clock. */
export function drawAt(v: number, clock = v >= 3 ? 1 : 0) {
  const from = Math.min(2, Math.floor(v));
  const t = v - from;
  return {
    outline: path(OUTLINES[from], OUTLINES[from + 1], t, true),
    lines: LINES[from].map((l, i) => {
      const next = LINES[from + 1][i];
      return from < 2 ? path(ends(l), ends(next), t) : path(l, next, t);
    }),
    words: close(v, 0),
    spine: close(v, 1),
    parts: close(v, 2),
    face: clamp((v - 2.4) * 2.4),
    ring: 1 - clamp(clock),
    tick: 1 - clamp((clock - 0.85) / 0.15),
  };
}

/** Scroll to picture. The drawing rests on each step and moves only between two of them. */
export function restAt(p: number, steps: number) {
  const v = Math.max(0, Math.min(steps - 1, p * steps - 0.5));
  const base = Math.floor(v);
  const t = clamp((v - base - 0.2) / 0.6);
  return base + t * t * (3 - 2 * t);
}
