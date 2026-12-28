import type { CSSProperties } from "react";
import { HeroText, HeroTitle } from "@/components/heroes/HeroCopy";
import { Depth } from "@/components/motion/Depth";
import { BookButton, GhostLink } from "@/components/page/BookButton";
import { siteConfig } from "@/lib/site-config";

type Point = [number, number];
/** A start point, then three points for every curve. */
type Stroke = Point[];

/** Pen strokes in writing order: the A in two, then the asterisk in three. */
const WIDE: { box: string; strokes: Stroke[] } = {
  box: "0 0 1000 700",
  strokes: [
    [[92, 652], [214, 470], [318, 262], [428, 52], [470, 232], [520, 446], [584, 622], [594, 650], [622, 652], [648, 628]],
    [[176, 462], [318, 416], [452, 408], [632, 398]],
    [[812, 48], [806, 130], [808, 220], [816, 300]],
    [[694, 118], [770, 150], [860, 190], [930, 232]],
    [[926, 102], [850, 150], [770, 200], [690, 250]],
  ],
};
const TALL: { box: string; strokes: Stroke[] } = {
  box: "0 0 390 640",
  strokes: [
    [[-6, 606], [62, 440], [118, 262], [168, 84], [206, 256], [250, 432], [304, 588], [312, 612], [334, 612], [356, 592]],
    [[30, 424], [112, 394], [190, 386], [312, 384]],
    [[298, 34], [295, 76], [296, 120], [301, 166]],
    [[238, 72], [276, 90], [318, 110], [354, 130]],
    [[352, 64], [314, 90], [276, 116], [236, 142]],
  ],
};
/** The nib is held at 40 degrees, which is what makes some strokes thick and some thin. */
const NIB: Point = [0.77, -0.64];

const round = (n: number) => Math.round(n * 10) / 10;

function centre(s: Stroke) {
  let d = `M${s[0].join(" ")}`;
  for (let i = 1; i < s.length; i += 3) d += `C${s.slice(i, i + 3).flat().join(" ")}`;
  return d;
}

/** The ink a flat nib leaves: one four-sided piece for every short step along the stroke. */
function ink(s: Stroke, nib: number) {
  const pts: Point[] = [s[0]];
  for (let i = 0; i + 3 < s.length; i += 3) {
    for (let k = 1; k <= 14; k++) {
      const t = k / 14;
      const u = 1 - t;
      pts.push([0, 1].map((c) => u ** 3 * s[i][c] + 3 * u * u * t * s[i + 1][c] + 3 * u * t * t * s[i + 2][c] + t ** 3 * s[i + 3][c]) as Point);
    }
  }
  const [dx, dy] = NIB.map((n) => (n * nib) / 2);
  const at = ([x, y]: Point, side: number) => `${round(x + dx * side)} ${round(y + dy * side)}`;
  return pts
    .slice(1)
    .map((q, i) => {
      const p = pts[i];
      // Every piece runs the same way round, or two overlapping ones would cancel out and leave a hole.
      const side = (q[0] - p[0]) * dy - (q[1] - p[1]) * dx > 0 ? 1 : -1;
      return `M${at(p, side)}L${at(q, side)}L${at(q, -side)}L${at(p, -side)}Z`;
    })
    .join("");
}

/** Each stroke of ink sits behind a mask, and the mask is what gets drawn. */
function PenGrade({ box, strokes, nib, name }: { box: string; strokes: Stroke[]; nib: number; name: string }) {
  return (
    <svg viewBox={box} className={`pen-grade pen-grade--${name}`} aria-hidden>
      {strokes.map((s, i) => (
        <g key={i} style={{ "--s": i } as CSSProperties}>
          <mask id={`pen-${name}-${i}`} maskUnits="userSpaceOnUse" x="-100" y="-100" width="1300" height="900">
            <path d={centre(s)} pathLength={1} strokeWidth={nib * 1.5} />
          </mask>
          <path d={ink(s, nib)} strokeWidth={nib * 0.12} mask={`url(#pen-${name}-${i})`} className="pen-grade__ink" />
        </g>
      ))}
    </svg>
  );
}

/** Grades and one review. Renders nothing until they are in site-config. */
function HeroProof() {
  const { aStarCount } = siteConfig.teaching;
  const grades = siteConfig.results.slice(0, 3);
  const review = siteConfig.testimonials[0];
  if (!aStarCount && !grades.length && !review) return null;
  return (
    <div className="hero-results__proof">
      {aStarCount ? (
        <p className="hero-results__grade">
          <strong>{aStarCount}</strong> A* grades
        </p>
      ) : null}
      {grades.map((g) => (
        <p key={g.session} className="hero-results__grade">
          <strong>{g.headline}</strong>
          <a className="link-u" href={g.sourceUrl} target="_blank" rel="noopener noreferrer">
            {g.session}
          </a>
        </p>
      ))}
      {review ? (
        <blockquote>
          <p>“{review.quote}”</p>
          <footer>{review.attribution}</footer>
        </blockquote>
      ) : null}
    </div>
  );
}

/** Type only. A pen writes a huge A*, and the headline is set across it. */
export function ResultsHero() {
  return (
    <header className="hero-results">
      <Depth shift={70} className="hero-results__art">
        <PenGrade {...WIDE} nib={84} name="wide" />
        <PenGrade {...TALL} nib={48} name="tall" />
      </Depth>
      <div className="hero-results__shell">
        <HeroTitle title="A* students." accent="A long record." />
        <div className="hero-results__foot">
          <HeroText lede="More than ten years of teaching one subject, and of students who earned A* and distinctions in it.">
            <BookButton />
            <GhostLink href="/how-he-teaches">How he teaches</GhostLink>
          </HeroText>
        </div>
        <HeroProof />
      </div>
    </header>
  );
}
