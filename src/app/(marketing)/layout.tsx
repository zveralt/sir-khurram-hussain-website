import type { ReactNode } from "react";
import { MarketingShell } from "@/components/layout/MarketingShell";

/** The shell lives here, not in the pages, so the header stays still when the page changes. */
export default function MarketingLayout({ children }: { children: ReactNode }) {
  return <MarketingShell>{children}</MarketingShell>;
}
