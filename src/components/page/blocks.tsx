import Image from "next/image";
import { CalendarDays, Check, MapPin, MonitorPlay, Wallet } from "lucide-react";
import { BookButton, GhostLink } from "@/components/page/BookButton";
import { FaqList } from "@/components/page/FaqList";
import { Khatam } from "@/components/page/Khatam";
import type { QA } from "@/lib/faq";
import { buildWaLink, feeRangeLabel, joinWords, networksLabel } from "@/lib/admissions";
import { portraits } from "@/lib/media";
import { siteConfig } from "@/lib/site-config";

const t = siteConfig.teaching;
const mainDays = joinWords(t.schedule.main);
const extraDays = joinWords(t.schedule.extra);

/** Days, places, online and fee in one bar. */
export function FactBar() {
  const facts = [
    { icon: CalendarDays, label: "Class days", value: mainDays, note: `Extra classes on ${extraDays}` },
    { icon: MapPin, label: "In Karachi", value: networksLabel(), note: `${t.batchesPerCampus} batches at every campus` },
    { icon: MonitorPlay, label: "Online", value: `Live on ${t.online.platform}`, note: "From anywhere" },
    { icon: Wallet, label: "Fee", value: feeRangeLabel(), note: "First class is free" },
  ];
  return (
    <dl className="widget-glass-card pg-facts" data-reveal>
      {facts.map(({ icon: Icon, label, value, note }) => (
        <div key={label}>
          <dt>
            <Icon strokeWidth={1.6} aria-hidden />
            {label}
          </dt>
          <dd>
            {value}
            <small>{note}</small>
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="pg-checks">
      {items.map((item) => (
        <li key={item}>
          <Check aria-hidden />
          {item}
        </li>
      ))}
    </ul>
  );
}

const NO_TIME = "Confirmed when you book";

/** One row per campus, then online. */
export function Timetable() {
  const days = `${mainDays}, extra ${extraDays}`;
  return (
    <div className="widget-glass-card pg-table" data-reveal>
      <div className="pg-table__row pg-table__row--head" aria-hidden>
        <span>Campus</span>
        <span>Days</span>
        <span>Time</span>
        <span>Contact</span>
      </div>
      {siteConfig.campuses.locations.map((c) => (
        <div key={c.id} className="pg-table__row">
          <h3>
            {c.name}
            <span className="pg-table__area">{c.area}</span>
          </h3>
          <p className="pg-table__days">{days}</p>
          <p className="pg-table__time">{c.time ?? NO_TIME}</p>
          <p className="pg-table__links">
            {c.whatsapp ? (
              <a
                className="pg-link"
                href={`https://wa.me/${c.whatsapp.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
            ) : c.phone ? (
              <a className="pg-link" href={`tel:${c.phone.tel}`} aria-label={`Call ${c.name}, ${c.phone.display}`}>
                {c.phone.display}
              </a>
            ) : null}
            <a className="pg-link" href={`/book?campus=${c.id}`} aria-label={`Book a free class at ${c.name}`}>
              Book here
            </a>
          </p>
        </div>
      ))}
      <div className="pg-table__row">
        <h3>
          Online
          <span className="pg-table__area">Live on {t.online.platform}</span>
        </h3>
        <p className="pg-table__days">{days}</p>
        <p className="pg-table__time">{t.schedule.times ?? NO_TIME}</p>
        <p className="pg-table__links">
          <a className="pg-link" href="/book?join=online" aria-label="Book a free online class">
            Book online
          </a>
        </p>
      </div>
    </div>
  );
}

export function FeeCard() {
  const wa = buildWaLink("fees");
  return (
    <div className="widget-glass-card pg-fee" data-reveal>
      <div className="pg-fee__main">
        <p className="pg-fee__price">{feeRangeLabel()}</p>
        <p className="pg-fee__note">{t.fees.note} The team confirms yours before you join.</p>
        <div className="pg-fee__actions">
          <BookButton />
          {wa ? (
            <a href={wa} className="btn btn-ghost" target="_blank" rel="noopener noreferrer">
              Ask about fees
            </a>
          ) : null}
        </div>
      </div>
      <div className="pg-fee__side">
        <CheckList
          items={[
            "Free orientation class before you pay anything",
            `Classes on ${mainDays}`,
            `Extra classes on ${extraDays}`,
            "Both papers of the 2058 syllabus",
            "Written practice every week",
          ]}
        />
      </div>
    </div>
  );
}

/** Campus or online, then the fee. */
export function WaysToJoin() {
  return (
    <>
      <div className="pg-ways">
        <article className="widget-glass-card pg-way" data-reveal>
          <span className="pg-card__icon" aria-hidden>
            <MapPin strokeWidth={1.5} />
          </span>
          <h3>On campus</h3>
          <p>Sit in the room with him, at a campus near you in Karachi.</p>
          <CheckList
            items={[
              `Every ${networksLabel()} campus`,
              `${t.batchesPerCampus} batches at each one`,
              `${mainDays}, extra ${extraDays}`,
            ]}
          />
          <GhostLink href="/fees">See campuses</GhostLink>
        </article>
        <article className="widget-glass-card pg-way" data-reveal>
          <span className="pg-card__icon" aria-hidden>
            <MonitorPlay strokeWidth={1.5} />
          </span>
          <h3>Online</h3>
          <p>The same teacher and the same syllabus, live on your screen.</p>
          <CheckList
            items={[
              `Live on ${t.online.platform}`,
              "From anywhere in Pakistan or abroad",
              "The same weekly written practice",
            ]}
          />
          <GhostLink href="/online-classes">How online works</GhostLink>
        </article>
      </div>
      <div className="widget-glass-card pg-ways__fee" data-reveal>
        <div>
          <strong>{feeRangeLabel()}</strong>
          <p>{t.fees.note}</p>
        </div>
        <BookButton />
      </div>
    </>
  );
}

export function Portrait({ sizes, priority = false }: { sizes: string; priority?: boolean }) {
  return (
    <div className="pg-portrait">
      <Khatam />
      <Image src={portraits.formal} alt="Sir Khurram Hussain" fill sizes={sizes} priority={priority} />
    </div>
  );
}

export function MeetSir() {
  return (
    <section id="about" className="section-anchor section-premium pg-section">
      <div className="pg-section__glow" aria-hidden />
      <div className="shell">
        <div className="pg-meet">
          <div data-reveal>
            <Portrait sizes="(max-width: 899px) 90vw, 384px" />
          </div>
          <div data-reveal>
            <p className="widget-section-header__eyebrow">Your teacher</p>
            <h2>
              Meet <span className="widget-section-header__title-gradient">Sir Khurram Hussain.</span>
            </h2>
            <p className="pg-meet__text">
              He has taught Cambridge O Level Islamiyat for more than ten years, at every {networksLabel()} campus in
              Karachi and live online. His classes begin with the idea, then the source, and only then the written
              answer.
            </p>
            <GhostLink href="/about">Read his story</GhostLink>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Results in one glance. Reviews and honours show only once they are supplied and confirmed. */
export function Record() {
  return (
    <>
      <div className="pg-record">
        <div className="pg-record__big" data-reveal>
          <Khatam />
          <strong>{t.aStarCount ? `${t.aStarCount}+` : t.yearsTeaching}</strong>
          <p>
            {t.aStarCount
              ? "A* grades in O Level Islamiyat"
              : "years teaching O Level Islamiyat, with a long record of A* and distinction students"}
          </p>
        </div>
        <ul className="pg-record__side">
          <li className="widget-glass-card pg-card" data-reveal>
            <h3 className="pg-card__title">{t.honours.show ? "Distinctions" : "Both papers, one teacher"}</h3>
            <p className="pg-card__body">
              {t.honours.show
                ? `Student distinctions in ${joinWords(t.honours.distinctionYears.map(String))}.`
                : "He teaches the whole 2058 syllabus himself, so the two papers support each other."}
            </p>
          </li>
          <li className="widget-glass-card pg-card" data-reveal>
            <h3 className="pg-card__title">{t.honours.show ? "Recognition" : "Written practice, every week"}</h3>
            <p className="pg-card__body">
              {t.honours.show
                ? `${t.honours.award}.`
                : "Students don’t meet a timed answer for the first time in the exam hall."}
            </p>
          </li>
        </ul>
      </div>
      {t.schoolsTaught.length ? <p className="pg-source">He has taught at {joinWords(t.schoolsTaught)}.</p> : null}
    </>
  );
}

export function Reviews({ limit }: { limit?: number }) {
  const reviews = siteConfig.testimonials.slice(0, limit);
  if (!reviews.length) return null;
  return (
    <ul className="pg-reviews">
      {reviews.map((r) => (
        <li key={r.quote} className="widget-glass-card" data-reveal>
          <blockquote>“{r.quote}”</blockquote>
          <p>
            {r.attribution}
            {r.source ? `, ${r.source}` : ""}
          </p>
        </li>
      ))}
    </ul>
  );
}

/** Heading on the left, answers on the right. */
export function FaqSection({
  items,
  title = "Quick",
  accent = "answers.",
  link = true,
}: {
  items: QA[];
  title?: string;
  accent?: string;
  link?: boolean;
}) {
  return (
    <section id="faq" className="section-anchor section-premium pg-section">
      <div className="shell">
        <div className="pg-split">
          <div className="pg-head" data-reveal>
            <div>
              <p className="widget-section-header__eyebrow">Questions</p>
              <h2 className="widget-section-header__title">
                {title} <span className="widget-section-header__title-gradient">{accent}</span>
              </h2>
            </div>
            {link ? (
              <div>
                <GhostLink href="/faq">All questions</GhostLink>
              </div>
            ) : null}
          </div>
          <div data-reveal>
            <FaqList items={items} />
          </div>
        </div>
      </div>
    </section>
  );
}

export function CambridgeDocs() {
  return (
    <ul className="pg-docs">
      {siteConfig.cambridgeDocuments.map((d) => (
        <li key={d.url} data-reveal>
          <a href={d.url} target="_blank" rel="noopener noreferrer" className="widget-glass-card">
            <strong>
              {d.title}
              <span className="sr-only"> (opens Cambridge’s site)</span>
            </strong>
            <span>{d.note}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
