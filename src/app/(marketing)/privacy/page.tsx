import { PageTransition } from "@/components/motion/PageTransition";
import { PageBody } from "@/components/page/PageBody";
import { PageHero } from "@/components/page/PageHero";
import { pageMeta } from "@/lib/page-meta";
import { siteConfig } from "@/lib/site-config";

export const metadata = pageMeta({
  title: "Privacy",
  description: "How Sir Khurram Hussain’s website handles the details you send through its forms.",
  path: "/privacy",
});

// TODO(client): review this page before launch.
export default function PrivacyPage() {
  return (
    <PageTransition>
      <PageHero eyebrow="Privacy" title="Your details." accent="Kept private." lede="Last updated December 2026." />
      <PageBody strip={false}>
      <section>
        <div className="shell">
        <div className="legal-copy">
        <h2>What we collect</h2>
        <p>
          When you book an orientation class or send a question, we receive the details you type: name, WhatsApp
          number, email if given, how you want to join, and any note.
        </p>
        <h2>How we use it</h2>
        <p>
          Only to reply to you and arrange classes. We do not sell your details or use them for unrelated
          marketing.
        </p>
        <h2>Who sees it</h2>
        <p>
          Sir Khurram’s team, and the services that deliver the message (such as WhatsApp or email). Classes on
          {` ${siteConfig.teaching.online.platform}`} are covered by that platform’s own policy.
        </p>
        <h2>On this device</h2>
        <p>
          The site remembers your light or dark theme preference in your browser. It does not store your form
          details after you send them.
        </p>
        <h2>Your choices</h2>
        <p>
          To see or delete what you sent us, email{" "}
          <a className="link-u text-fg" href={`mailto:${siteConfig.contact.email}`}>
            {siteConfig.contact.email}
          </a>
          .
        </p>
        </div>
        </div>
      </section>
      </PageBody>
    </PageTransition>
  );
}
