import { type ReactNode, ViewTransition } from "react";

/**
 * Soft fade between pages. Wrap each page.tsx in it, not the layout, which stays mounted.
 * The header has its own view-transition-name, so it does not move.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
