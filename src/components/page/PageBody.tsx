import type { ReactNode } from "react";
import { ClosingCtaSection } from "@/components/sections/ClosingCtaSection";

/** Everything under the page opening. Ends with the booking strip unless the page is the booking page. */
export function PageBody({
  children,
  strip = true,
  stripSecondary,
}: {
  children: ReactNode;
  strip?: boolean;
  stripSecondary?: { href: string; label: string };
}) {
  return (
    <div className="home-rest pg-body">
      {children}
      {strip ? <ClosingCtaSection secondary={stripSecondary} /> : null}
    </div>
  );
}
