import { Building2, MonitorPlay } from "lucide-react";
import { SectionScene } from "@/components/ui/SectionScene";
import { SectionHeader } from "@/components/widgets";
import { hasCampusList, siteConfig } from "@/lib/site-config";
import { joinWords } from "@/lib/admissions";

const t = siteConfig.teaching;

export function WhereHeTeaches() {
  const campuses = siteConfig.campuses.locations;
  const days = joinWords(t.schedule.main);

  return (
    <section id="campuses" className="section-anchor section-premium where-teaches">
      <SectionScene emerald />
      <div className="shell section-premium__shell">
        <SectionHeader
          eyebrow="Where he teaches"
          title="On campus in Karachi,"
          titleLine2="or online."
          lede={`${t.batchesPerCampus} batches at every campus, on ${days}, with extra classes on ${joinWords(
            t.schedule.extra,
          )}.`}
        />
        <ul className="where-teaches__grid">
          {t.networks.map((n) => (
            <li key={n.name} className="where-teaches__card">
              <span className="where-teaches__icon" aria-hidden>
                <Building2 />
              </span>
              <h3 className="where-teaches__name font-display">{n.name}</h3>
              <p className="where-teaches__meta">
                All {n.name} campuses · {t.batchesPerCampus} batches each
              </p>
              {hasCampusList() ? (
                <ul className="where-teaches__campus-list">
                  {campuses.map((c) => (
                    <li key={c.id}>
                      {c.name}
                      <span>{c.area}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
              {n.url ? (
                <a className="where-teaches__link" href={n.url} target="_blank" rel="noopener noreferrer">
                  Visit {n.name} <span aria-hidden>↗</span>
                </a>
              ) : null}
            </li>
          ))}
          <li className="where-teaches__card where-teaches__card--online">
            <span className="where-teaches__icon" aria-hidden>
              <MonitorPlay />
            </span>
            <h3 className="where-teaches__name font-display">Online · {t.online.platform}</h3>
            <p className="where-teaches__meta">Join from anywhere in Pakistan or abroad.</p>
            {t.online.url ? (
              <a className="where-teaches__link" href={t.online.url} target="_blank" rel="noopener noreferrer">
                Open {t.online.platform} <span aria-hidden>↗</span>
              </a>
            ) : null}
          </li>
        </ul>
      </div>
    </section>
  );
}
