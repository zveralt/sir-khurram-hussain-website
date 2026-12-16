"use client";

type ViewTransitionDoc = Document & {
  startViewTransition?: (cb: () => void) => { finished: Promise<void> };
};

/**
 * Theme switch. Instead of letting hundreds of elements run their own colour
 * transitions at once (which caused the lag), it turns CSS transitions off for
 * the switch and crossfades the whole page as one GPU snapshot where the
 * browser supports View Transitions.
 */
export function ThemeToggleButton() {
  const toggle = () => {
    const root = document.documentElement;
    const nextDark = !root.classList.contains("dark");

    const apply = () => {
      root.classList.toggle("dark", nextDark);
      root.style.colorScheme = nextDark ? "dark" : "light";
      try {
        localStorage.setItem("theme", nextDark ? "dark" : "light");
      } catch {
        /* private mode */
      }
    };

    root.classList.add("theme-switching");
    const done = () => {
      requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove("theme-switching")));
    };

    const doc = document as ViewTransitionDoc;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (doc.startViewTransition && !reduced) {
      doc.startViewTransition(apply).finished.finally(done);
    } else {
      apply();
      done();
    }
  };

  return (
    <button
      type="button"
      aria-label="Toggle light and dark theme"
      className="theme-toggle-button inline-flex h-10 w-10 items-center justify-center"
      onClick={toggle}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
        <circle cx="12" cy="12" r="8.25" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 3.75a8.25 8.25 0 0 1 0 16.5z" fill="currentColor" />
      </svg>
    </button>
  );
}
