import { PageTransition } from "@/components/motion/PageTransition";
import { HomePageContent } from "@/components/home/HomePageContent";
import {
  defaultDescription,
  organizationName,
  siteName,
  siteUrl,
} from "@/lib/site";

export const metadata = { alternates: { canonical: "/" } };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: `${siteName} Academic Studio`,
  description: defaultDescription,
  url: siteUrl,
  founder: {
    "@type": "Person",
    name: siteName,
  },
  parentOrganization: {
    "@type": "Organization",
    name: organizationName,
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageTransition>
        <HomePageContent />
      </PageTransition>
    </>
  );
}
