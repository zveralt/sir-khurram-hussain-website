export type NavItem = { href: string; label: string };

export const COURSE_HREF = "/courses/o-level-islamiyat-2058";

/** Top menu. The solid Free class button sits after it. */
export const mainNav: NavItem[] = [
  { href: COURSE_HREF, label: "Course" },
  { href: "/how-he-teaches", label: "How he teaches" },
  { href: "/results", label: "Results" },
  { href: "/fees", label: "Timings & fees" },
  { href: "/library", label: "Study library" },
  { href: "/about", label: "About" },
];

export const footerClasses: NavItem[] = [
  { href: COURSE_HREF, label: "Course" },
  { href: "/fees", label: "Timings & fees" },
  { href: "/online-classes", label: "Online classes" },
  { href: "/book", label: "Book a free class" },
  { href: "/faq", label: "Questions" },
];

export const footerLearn: NavItem[] = [
  { href: "/how-he-teaches", label: "How he teaches" },
  { href: "/library", label: "Study library" },
  { href: "/past-papers", label: "Exam practice" },
  { href: "/results", label: "Results" },
  { href: "/about", label: "About" },
];
