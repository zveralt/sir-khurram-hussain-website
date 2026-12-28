import Link from "next/link";
import { ORIENTATION_HREF } from "@/lib/admissions";

/** The one solid button on the site. */
export function BookButton({ query = "" }: { query?: string }) {
  return (
    <Link href={`${ORIENTATION_HREF}${query}`} className="btn btn-primary">
      Book a free class <span className="arrow">→</span>
    </Link>
  );
}

export function GhostLink({ href, children }: { href: string; children: string }) {
  return (
    <Link href={href} className="btn btn-ghost">
      {children} <span className="arrow">→</span>
    </Link>
  );
}
