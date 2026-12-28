import type { ReactNode } from "react";

type Props = {
  id?: string;
  eyebrow: string;
  title: string;
  accent?: string;
  lede?: ReactNode;
  /** Sits beside the heading on wide screens, under the lede. */
  aside?: ReactNode;
  alt?: boolean;
  className?: string;
  children: ReactNode;
};

export function Section({ id, eyebrow, title, accent, lede, aside, alt, className = "", children }: Props) {
  return (
    <section
      id={id}
      className={`section-anchor section-premium pg-section${alt ? " section-premium--alt" : ""} ${className}`.trim()}
    >
      <div className="pg-section__glow" aria-hidden />
      <div className="shell pg-section__shell">
        <div className="pg-head" data-reveal>
          <div>
            <p className="widget-section-header__eyebrow">{eyebrow}</p>
            <h2 className="widget-section-header__title">
              {title}
              {accent ? (
                <>
                  {" "}
                  <span className="widget-section-header__title-gradient">{accent}</span>
                </>
              ) : null}
            </h2>
          </div>
          {lede || aside ? (
            <div className="pg-head__aside">
              {lede ? <p className="widget-section-header__lede">{lede}</p> : null}
              {aside}
            </div>
          ) : null}
        </div>
        {children}
      </div>
    </section>
  );
}
