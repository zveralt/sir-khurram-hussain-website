import { Compass } from "lucide-react";
import { MarketingShell } from "@/components/layout/MarketingShell";
import { BookButton, GhostLink } from "@/components/page/BookButton";
import { PageHero } from "@/components/page/PageHero";

export default function NotFound() {
  return (
    <MarketingShell>
      <PageHero
        eyebrow="Page not found"
        title="This page"
        accent="isn’t here."
        lede="The link may be old. The course, the timings and the booking form are all one tap away."
        actions={
          <>
            <BookButton />
            <GhostLink href="/">Go home</GhostLink>
          </>
        }
        emblem={{ icon: Compass, points: 8 }}
      />
    </MarketingShell>
  );
}
