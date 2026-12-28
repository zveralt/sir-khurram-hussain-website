import type { QA } from "@/lib/faq";

export function FaqList({ items, openFirst = true }: { items: QA[]; openFirst?: boolean }) {
  return (
    <div className="pg-faq">
      {items.map((item, i) => (
        <details key={item.id} className="pg-faq__item" open={openFirst && i === 0}>
          <summary>
            {item.q}
            <span className="pg-faq__icon" aria-hidden />
          </summary>
          <p>{item.a}</p>
        </details>
      ))}
    </div>
  );
}
