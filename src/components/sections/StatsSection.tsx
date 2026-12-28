import { Draw } from "@/components/motion/Draw";
import { GlassCard } from "@/components/widgets";
import { CampusPins, SyllabusNodes, YearBars } from "@/components/sections/stats-visuals";
import { StatsStatement } from "@/components/sections/StatsStatement";
import { siteConfig } from "@/lib/site-config";

type VisualKind = "years" | "pins" | "nodes";

export function StatsSection() {
  const hs = siteConfig.headlineStats;

  const items: { key: string; value: number; suffix?: string; label: string; visual: VisualKind }[] = [];
  for (const [key, visual] of [
    ["yearsTeaching", "years"],
    ["campuses", "pins"],
    ["syllabusFields", "nodes"],
  ] as const) {
    const slot = hs[key];
    if (slot) items.push({ key, value: slot.value, suffix: slot.suffix, label: slot.label, visual });
  }

  if (!items.length) return null;

  const statement = siteConfig.statement;

  return (
    <section
      id="stats"
      className="section-anchor section-premium section-premium--alt stats-section"
    >
      <div className="stats-section__glow" aria-hidden />
      <div className="shell section-premium__shell">
        <div className="stats-section__layout">
          <div className="stats-section__intro">
            <div className="stats-section__titles">
              <p className="widget-section-header__eyebrow">By the numbers</p>
              <h2 className="widget-section-header__title">
                A decade of teaching.{" "}
                <span className="widget-section-header__title-gradient">One subject.</span>
              </h2>
            </div>
            <div className="stats-section__aside">
              <p className="widget-section-header__lede">
                Years in the classroom, campuses across Karachi, and every part of the 2058 syllabus.
              </p>
            </div>
          </div>

          <ul className="stats-section__grid" data-count={items.length}>
            {items.map((item) => (
              <li key={item.key}>
                <StatsFact
                  value={item.value}
                  suffix={item.suffix}
                  label={item.label}
                  visual={item.visual}
                />
              </li>
            ))}
          </ul>
          <StatsStatement text={statement} />
        </div>
      </div>
    </section>
  );
}

function StatsFact({
  value,
  suffix,
  label,
  visual,
}: {
  value: number;
  suffix?: string;
  label: string;
  visual: VisualKind;
}) {
  return (
    <GlassCard className="stats-card" padding="md">
      <Draw className="stats-card__art">
        {visual === "pins" ? <CampusPins /> : null}
        {visual === "years" ? <YearBars /> : null}
        {visual === "nodes" ? <SyllabusNodes /> : null}
      </Draw>
      <p className="stats-card__value font-display">{value}{suffix}</p>
      <h3 className="stats-card__title font-display">{label}</h3>
    </GlassCard>
  );
}
