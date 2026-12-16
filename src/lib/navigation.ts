export type NavItem = {
  href: string;
  label: string;
};

/** Homepage section anchors — admissions-focused header (no layout change on target sections). */
export const admissionsHeaderNav: NavItem[] = [
  { href: "/courses", label: "Courses" },
  { href: "/fees", label: "Fees" },
  { href: "/past-papers", label: "Past papers" },
  { href: "/library", label: "Library" },
  { href: "/results", label: "Results" },
  { href: "/about", label: "About" },
];

export const primaryNav: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/philosophy", label: "Philosophy" },
  { href: "/courses", label: "Courses" },
  { href: "/library", label: "Library" },
  { href: "/syllabus-map", label: "Syllabus" },
  { href: "/contact", label: "Contact" },
];

export const footerStudio: NavItem[] = [
  { href: "/about", label: "About" },
  { href: "/results", label: "Results" },
  { href: "/fees", label: "Fees & timings" },
  { href: "/philosophy", label: "Teaching philosophy" },
  { href: "/expertise", label: "Expertise" },
  { href: "/faq", label: "Questions" },
];

export const footerLearn: NavItem[] = [
  { href: "/courses", label: "O Level Islamiyat" },
  { href: "/past-papers", label: "Exam practice" },
  { href: "/library", label: "Study library" },
  { href: "/syllabus-map", label: "Syllabus map" },
  { href: "/portal/login", label: "Student portal" },
  { href: "/portal?demo=student", label: "Portal demo" },
];
