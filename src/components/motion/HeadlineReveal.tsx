import type { CSSProperties, ReactNode } from "react";

type Props = { lines: { text: ReactNode; className?: string }[] };

/**
 * Lines rise out of a mask, one after another. Hero headline only, once per page.
 * CSS runs it, not framer-motion, so the headline never waits for JavaScript to load.
 */
export function HeadlineReveal({ lines }: Props) {
  return lines.map(({ text, className = "" }, i) => (
    <span key={i} className="headline-line">
      <span className={`headline-line__ink ${className}`.trim()} style={{ "--i": i } as CSSProperties}>
        {text}
      </span>
      {/* Keeps the words apart when the heading is copied or read aloud. */}{" "}
    </span>
  ));
}
