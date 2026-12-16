"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ORIENTATION_HREF } from "@/lib/admissions";

/** Sticky mobile bar shown after the hero scrolls away. */
export function MobileCtaBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const nearForm = document.getElementById("register")?.getBoundingClientRect();
      const formVisible = nearForm ? nearForm.top < window.innerHeight && nearForm.bottom > 0 : false;
      setShow(window.scrollY > window.innerHeight * 0.85 && !formVisible);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className={`mobile-cta-bar lg:hidden${show ? " mobile-cta-bar--show" : ""}`} aria-hidden={!show}>
      <Link href={ORIENTATION_HREF} className="btn btn-primary mobile-cta-bar__primary" tabIndex={show ? 0 : -1}>
        Book free orientation
      </Link>
      <Link href="/fees" className="btn btn-ghost mobile-cta-bar__secondary" tabIndex={show ? 0 : -1}>
        Fees
      </Link>
    </div>
  );
}
