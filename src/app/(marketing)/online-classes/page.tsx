import { CalendarCheck, MessageCircle, MonitorPlay, PenLine } from "lucide-react";
import { MarketingShell } from "@/components/layout/MarketingShell";
import { BookButton, GhostLink } from "@/components/page/BookButton";
import { CardGrid } from "@/components/page/CardGrid";
import { PageBody } from "@/components/page/PageBody";
import { PageHero } from "@/components/page/PageHero";
import { Section } from "@/components/page/Section";
import { FaqSection } from "@/components/page/blocks";
import { networksLabel, scheduleLabel } from "@/lib/admissions";
import { ONLINE_FAQ } from "@/lib/faq";
import { pageMeta } from "@/lib/page-meta";
import { siteConfig } from "@/lib/site-config";

const t = siteConfig.teaching;

export const metadata = pageMeta({
  title: "Online O Level Islamiyat classes",
  description: `Live online O Level Islamiyat (2058) classes with Sir Khurram Hussain on ${t.online.platform}, from anywhere in Pakistan or abroad. First class free.`,
  path: "/online-classes",
});

const ROWS: [string, string, string][] = [
  ["Teacher", "Sir Khurram Hussain", "Sir Khurram Hussain"],
  ["Syllabus", "Both 2058 papers", "Both 2058 papers"],
  ["Where", `${networksLabel()} campuses in Karachi`, `Live on ${t.online.platform}, from anywhere`],
  ["Days", scheduleLabel(), scheduleLabel()],
  ["Written practice", "Every week", "Every week"],
  ["First class", "Free", "Free"],
];

export default function OnlineClassesPage() {
  return (
    <MarketingShell>
      <PageHero
        eyebrow="Online classes"
        title="Same teacher."
        accent="Wherever you are."
        lede={`Live O Level Islamiyat with Sir Khurram on ${t.online.platform}, for students across Pakistan and abroad.`}
        actions={
          <>
            <BookButton query="?join=online" />
            <GhostLink href="/fees">Timings &amp; fees</GhostLink>
          </>
        }
        facts={["Live classes", "Both papers", "First class free"]}
        emblem={{ icon: MonitorPlay, points: 12 }}
      />
      <PageBody>
        <Section
          id="how-it-works"
          eyebrow="How it runs"
          title="From your room"
          accent="to his classroom."
          lede="Four steps, and the first one takes a minute."
        >
          <CardGrid
            columns={4}
            numbered
            items={[
              { icon: CalendarCheck, title: "Book the free class", body: "Fill in the short form and choose Online." },
              { icon: MessageCircle, title: "Get your details", body: `We reply on WhatsApp with your batch and how to join on ${t.online.platform}.` },
              { icon: MonitorPlay, title: "Join live", body: "Come to your orientation class and see how he teaches." },
              { icon: PenLine, title: "Write every week", body: "Decided to stay? You follow the same written practice as campus students." },
            ]}
          />
        </Section>
        <Section
          id="compare"
          alt
          eyebrow="Side by side"
          title="On campus or online."
          accent="The same course."
        >
          <div className="widget-glass-card" data-reveal>
            <table className="pg-versus">
              <thead>
                <tr>
                  <th scope="col">
                    <span className="sr-only">What</span>
                  </th>
                  <th scope="col">On campus</th>
                  <th scope="col">Online</th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map(([label, campus, online]) => (
                  <tr key={label}>
                    <th scope="row">{label}</th>
                    <td>{campus}</td>
                    <td>{online}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
        <FaqSection items={ONLINE_FAQ} title="Joining" accent="online." />
      </PageBody>
    </MarketingShell>
  );
}
