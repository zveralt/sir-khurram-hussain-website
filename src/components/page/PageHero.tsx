import type { ReactNode } from "react";
import { Depth } from "@/components/motion/Depth";
import { HeadlineReveal } from "@/components/motion/HeadlineReveal";
import { Emblem, type EmblemProps } from "@/components/page/Emblem";

type Props = {
  eyebrow: string;
  title: string;
  accent?: string;
  lede?: ReactNode;
  actions?: ReactNode;
  /** Short facts: they float around the emblem on wide screens and sit under the text on phones. */
  facts?: string[];
  emblem?: EmblemProps;
  /** Replaces the emblem, e.g. with a portrait. */
  visual?: ReactNode;
};

/** Page opening in the home page style: two short sentences, soft grid, one glow. */
export function PageHero({ eyebrow, title, accent, lede, actions, facts, emblem, visual }: Props) {
  const hasVisual = Boolean(emblem || visual);
  return (
    <header className={`pg-hero${hasVisual ? "" : " pg-hero--plain"}`}>
      <div className="pg-hero__scene" aria-hidden />
      <div className="pg-hero__shell">
        <div className="pg-hero__copy">
          <p className="widget-section-header__eyebrow">{eyebrow}</p>
          <h1 className="pg-hero__title">
            <HeadlineReveal
              lines={[
                { text: title },
                ...(accent ? [{ text: <span className="pg-hero__accent">{accent}</span> }] : []),
              ]}
            />
          </h1>
          {lede ? <p className="pg-hero__lede">{lede}</p> : null}
          {actions ? <div className="pg-hero__actions">{actions}</div> : null}
          {facts?.length ? (
            <ul className="pg-hero__facts">
              {facts.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          ) : null}
        </div>
        {hasVisual ? (
          <Depth shift={44} className="pg-hero__visual">
            {visual ?? (emblem ? <Emblem {...emblem} /> : null)}
          </Depth>
        ) : null}
      </div>
    </header>
  );
}
