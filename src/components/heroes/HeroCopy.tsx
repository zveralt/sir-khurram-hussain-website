import type { ReactNode } from "react";
import { HeadlineReveal } from "@/components/motion/HeadlineReveal";

/** The words every hero shares. Each hero decides where they sit. */
export function HeroTitle({ title, accent }: { title: string; accent: string }) {
  return (
    <h1 className="pg-hero__title">
      <HeadlineReveal lines={[{ text: title }, { text: <span className="pg-hero__accent">{accent}</span> }]} />
    </h1>
  );
}

export function HeroText({ lede, children }: { lede: string; children: ReactNode }) {
  return (
    <>
      <p className="pg-hero__lede">{lede}</p>
      <div className="pg-hero__actions">{children}</div>
    </>
  );
}
