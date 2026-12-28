"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NavMarker } from "@/components/motion/NavMarker";
import { ThemeToggleButton } from "@/components/ThemeToggleButton";
import { ORIENTATION_HREF } from "@/lib/admissions";
import { mainNav } from "@/lib/navigation";
import { siteConfig } from "@/lib/site-config";

export function SiteHeader() {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  // The header outlives the page, so the menu remembers where it was opened and closes when that changes.
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === pathname;
  const setOpen = (next: boolean) => setOpenAt(next ? pathname : null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenAt(null);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`site-header fixed inset-x-0 top-0 z-50${scrolled && !open ? " site-header--scrolled" : ""}`}
      >
        <div className="shell flex h-16 md:h-[4.5rem] items-center gap-5 md:gap-6">
          <Link href="/" className="flex items-baseline gap-2.5 min-w-0 shrink-0" onClick={() => setOpen(false)}>
            <span className="site-header__logo font-heading text-[0.98rem] sm:text-[1.06rem] font-semibold tracking-[-0.02em]">
              SIR KHURRAM HUSSAIN
            </span>
            <span className="site-header__studio hidden xl:inline font-mono text-[0.65rem] uppercase tracking-[0.18em]">
              Islamiyat
            </span>
          </Link>

          <nav ref={navRef} aria-label="Primary" className="relative hidden lg:flex flex-1 items-center justify-center gap-3 xl:gap-5">
            {mainNav.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={pathname === l.href ? "page" : undefined}
                className="site-header__link relative whitespace-nowrap text-[0.68rem] xl:text-[0.72rem] font-medium tracking-[0.08em] uppercase"
              >
                {l.label}
              </Link>
            ))}
            <NavMarker nav={navRef} pathname={pathname} />
          </nav>

          <div className="ml-auto flex items-center gap-2.5 shrink-0">
            <ThemeToggleButton />
            <Link
              href={ORIENTATION_HREF}
              className="site-header__catalogue btn btn-primary hidden lg:inline-flex"
            >
              Free class <span className="arrow">→</span>
            </Link>
            <button
              type="button"
              className="site-header__menu-btn lg:hidden inline-flex items-center justify-center"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen(!open)}
            >
              <span className="relative block h-3 w-6">
                <span
                  className={`site-header__menu-bar absolute left-0 top-0 h-px w-6 transition-transform duration-300 ${open ? "translate-y-1.5 rotate-45" : ""}`}
                />
                <span
                  className={`site-header__menu-bar absolute left-0 bottom-0 h-px w-6 transition-transform duration-300 ${open ? "-translate-y-1.5 -rotate-45" : ""}`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`site-header__mobile-drawer lg:hidden fixed inset-0 top-16 md:top-[4.5rem] z-40 transition-[opacity,visibility] duration-400 ${
          open ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
        }`}
      >
        <nav aria-label="Mobile" className="shell flex h-full flex-col pt-8 pb-10 overflow-y-auto">
          <ul className="flex-1">
            {mainNav.map((l, i) => (
              <li key={l.href} className="border-b border-line">
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline justify-between py-4 font-display text-[1.7rem] font-semibold leading-none text-fg"
                >
                  {l.label}
                  <span className="font-mono text-[0.7rem] text-muted">{String(i + 1).padStart(2, "0")}</span>
                </Link>
              </li>
            ))}
            <li className="border-b border-line">
              <a
                href={siteConfig.lms.studentLoginUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="flex items-baseline justify-between py-4 font-display text-[1.7rem] font-semibold leading-none text-fg"
              >
                Student login
                <span className="font-mono text-[0.7rem] text-muted">{String(mainNav.length + 1).padStart(2, "0")}</span>
              </a>
            </li>
          </ul>
          <Link href={ORIENTATION_HREF} onClick={() => setOpen(false)} className="btn btn-primary w-full min-h-12 mt-6">
            Book a free class <span className="arrow">→</span>
          </Link>
        </nav>
      </div>
    </>
  );
}
