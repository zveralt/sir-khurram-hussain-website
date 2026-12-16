import { siteConfig } from "@/lib/site-config";

const t = siteConfig.teaching;

export function TrustStrip() {
  const items = [
    { value: t.yearsTeaching, label: "Years teaching Islamiyat" },
    { value: t.syllabusCode, label: "Cambridge O Level syllabus" },
    { value: "Free", label: "Orientation class" },
    { value: "Sat–Sun", label: "Weekend classes, extra on Friday" },
  ];

  return (
    <section aria-label="At a glance" className="trust-strip">
      <div className="shell">
        <ul className="trust-strip__list">
          {items.map((item) => (
            <li key={item.label} className="trust-strip__item">
              <span className="trust-strip__value font-display">{item.value}</span>
              <span className="trust-strip__label">{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
