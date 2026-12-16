import Link from "next/link";
import { CalendarDays, MapPin, MonitorPlay, Wallet } from "lucide-react";
import { SectionScene } from "@/components/ui/SectionScene";
import { SectionHeader } from "@/components/widgets";
import { siteConfig } from "@/lib/site-config";
import { SYLLABUS_NODES } from "@/lib/syllabus";
import { feeRangeLabel, networksLabel, ORIENTATION_HREF, scheduleLabel } from "@/lib/admissions";

const t = siteConfig.teaching;

export function CourseSpotlight({
  headingLevel = "h3",
  withHeader = true,
}: {
  headingLevel?: "h2" | "h3";
  withHeader?: boolean;
}) {
  const facts = [
    { icon: CalendarDays, label: "Classes", value: scheduleLabel() },
    { icon: MapPin, label: "Where", value: `${networksLabel()} campuses` },
    { icon: MonitorPlay, label: "Online", value: `Live on ${t.online.platform}` },
    { icon: Wallet, label: "Fee", value: feeRangeLabel() },
  ];
  const Title = headingLevel;

  return (
    <section id="courses" className="section-anchor section-premium course-spotlight">
      <SectionScene />
      <div className="shell section-premium__shell">
        {withHeader ? (
        <SectionHeader
          eyebrow="The course"
          title="One subject,"
          titleLine2="taught properly."
          lede={`${t.level} ${t.subject.replace(/^O Level /, "")} ${t.syllabusCode}, from the first Qur’anic passage to timed exam answers.`}
        />
        ) : null}

        <article className="course-spotlight__card">
          <div className="course-spotlight__main">
            <div className="course-spotlight__tags">
              <span className="course-spotlight__tag">{t.syllabusCode}</span>
              <span className="course-spotlight__tag">{t.level}</span>
              {t.freeOrientation ? (
                <span className="course-spotlight__tag course-spotlight__tag--accent">Free orientation class</span>
              ) : null}
            </div>
            <Title className="course-spotlight__title font-display">O Level Islamiyat</Title>
            <p className="course-spotlight__body">
              Paper 1 and Paper 2 covered in order: the Qur’an, the life of the Prophet (PBUH), the first Muslim
              community, hadith, the caliphs, and the articles and pillars of faith, with regular written practice
              toward Cambridge answers.
            </p>
            <ul className="course-spotlight__fields" aria-label="Syllabus fields">
              {SYLLABUS_NODES.map((n) => (
                <li key={n.id}>{n.title}</li>
              ))}
            </ul>
            <div className="course-spotlight__actions">
              <Link href={ORIENTATION_HREF} className="btn btn-primary">
                Book free orientation <span className="arrow">→</span>
              </Link>
              {withHeader ? (
                <Link href="/courses" className="btn btn-ghost">
                  Course details
                </Link>
              ) : null}
            </div>
          </div>

          <dl className="course-spotlight__facts">
            {facts.map(({ icon: Icon, label, value }) => (
              <div key={label} className="course-spotlight__fact">
                <dt>
                  <Icon className="course-spotlight__fact-icon" aria-hidden />
                  {label}
                </dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </article>
      </div>
    </section>
  );
}
