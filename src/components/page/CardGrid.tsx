import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import type { CSSProperties } from "react";

export type InfoCard = {
  icon: LucideIcon;
  title: string;
  body: string;
  href?: string;
  linkLabel?: string;
};

/** Glass cards: one line icon, an optional step number, a short title and two lines. */
export function CardGrid({
  items,
  columns = 3,
  numbered = false,
}: {
  items: InfoCard[];
  columns?: 2 | 3 | 4;
  numbered?: boolean;
}) {
  const Tag = numbered ? "ol" : "ul";
  return (
    <Tag className={`pg-cards pg-cards--${columns}`}>
      {items.map(({ icon: Icon, title, body, href, linkLabel }, i) => (
        <li
          key={title}
          className="widget-glass-card pg-card"
          data-reveal
          style={{ "--reveal-delay": `${i * 70}ms` } as CSSProperties}
        >
          <span className="pg-card__icon" aria-hidden>
            <Icon strokeWidth={1.5} />
          </span>
          {numbered ? <span className="pg-card__num">{String(i + 1).padStart(2, "0")}</span> : null}
          <h3 className="pg-card__title">{title}</h3>
          <p className="pg-card__body">{body}</p>
          {href ? (
            <Link href={href} className="pg-link">
              {linkLabel ?? "Read more"} <span aria-hidden>→</span>
            </Link>
          ) : null}
        </li>
      ))}
    </Tag>
  );
}
