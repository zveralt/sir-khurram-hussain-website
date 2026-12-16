import Link from "next/link";
import { Globe, Mail, MapPin, Phone } from "lucide-react";
import { FooterBackToTop } from "@/components/layout/FooterBackToTop";
import { FooterNewsletterForm } from "@/components/layout/FooterNewsletterForm";
import { footerLearn, footerStudio } from "@/lib/navigation";
import { aarkLmsPublicUrl, skhContact } from "@/lib/site";
import { siteConfig } from "@/lib/site-config";

const columns = [
  { title: "Navigate", links: footerStudio },
  { title: "Learn", links: footerLearn },
];

export function SiteFooter() {
  const newsletterEnabled = Boolean(process.env.NEWSLETTER_WEBHOOK_URL);

  return (
    <footer className="footer-premium relative">
      <FooterBackToTop />
      <div className="shell">
        <div className="footer-premium__grid">
          {columns.map((c) => (
            <div key={c.title}>
              <p className="footer-premium__col-title">{c.title}</p>
              <ul className="footer-premium__links">
                {c.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="footer-premium__link">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
              {c.title === "Navigate" && newsletterEnabled ? <FooterNewsletterForm /> : null}
            </div>
          ))}

          <div>
            <p className="footer-premium__col-title">Contact</p>
            <ul className="footer-premium__links footer-premium__contact">
              <li>
                <a className="footer-premium__contact-item" href={`mailto:${skhContact.email}`}>
                  <Mail aria-hidden />
                  <span>{skhContact.email}</span>
                </a>
              </li>
              <li>
                <a className="footer-premium__contact-item" href={`tel:${skhContact.phoneTel}`}>
                  <Phone aria-hidden />
                  <span>{skhContact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a className="footer-premium__contact-item" href={skhContact.web} target="_blank" rel="noopener noreferrer">
                  <Globe aria-hidden />
                  <span>skh.com.pk</span>
                </a>
              </li>
              <li>
                <span className="footer-premium__contact-item">
                  <MapPin aria-hidden />
                  <span>{siteConfig.campuses.city}</span>
                </span>
              </li>
            </ul>
          </div>

          <div>
            <p className="footer-premium__col-title">Connect</p>
            <a className="footer-premium__portal" href={aarkLmsPublicUrl} target="_blank" rel="noopener noreferrer">
              Student portal
            </a>
          </div>
        </div>

        <p className="footer-premium__good-to-know">
          <span className="font-medium text-fg">Good to know — </span>
          {siteConfig.goodToKnow}
        </p>

        <div className="footer-premium__bar">
          <p>
            © 2026 Sir Khurram Hussain ·{" "}
            <Link href="/privacy" className="footer-premium__link">
              Privacy
            </Link>{" "}
            ·{" "}
            <Link href="/terms" className="footer-premium__link">
              Terms
            </Link>
          </p>
          <p>
            Designed &amp; built by{" "}
            <a
              className="footer-premium__link"
              href="https://www.istiqeme.net/technologies"
              target="_blank"
              rel="noopener noreferrer"
            >
              Istiqeme Technologies
            </a>
          </p>
        </div>

        <p className="footer-premium__mark" aria-hidden>
          SKH
        </p>
      </div>
    </footer>
  );
}
