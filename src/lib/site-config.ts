import { LIBRARY_TITLES } from "@/lib/library";

export type Campus = {
  id: string;
  name: string;
  area: string;
  network: string;
  /** Class time once confirmed, e.g. "10:00 am to 12:00 pm". Null shows "Confirmed when you book". */
  time: string | null;
  /** Campus phone as published by SKH. */
  phone: { display: string; tel: string } | null;
  /** E.164 number, only once confirmed as WhatsApp. */
  whatsapp: string | null;
};

export type ClassStep = {
  title: string;
  body: string;
  /** e.g. "Weeks 1–3" — shown only when provided */
  duration?: string;
};

export type BatchOffering = {
  id: string;
  label: string;
  schedule: string;
  seatsTotal: number;
  seatsFilled: number;
  featured?: boolean;
};

export type SiteStat = {
  label: string;
  value: string;
  source?: string;
};

export type FeeBand = {
  label: string;
  amount: string;
  notes?: string;
};

export type TimetableEntry = {
  label: string;
  schedule: string;
};

export type PublishedResult = {
  session: string;
  headline: string;
  sourceUrl: string;
};

export type Testimonial = {
  quote: string;
  attribution: string;
  source?: string;
};

export type AdmissionsStatus = {
  status: "open" | "waitlist" | "closed";
  termLabel: string;
  note?: string;
};

export type CourseChip = { label: string };

export type CourseOffering = {
  id: string;
  numeral: string;
  codeLine: string;
  title: string;
  description: string;
  illustration: "open-book" | "minaret" | "star-8";
  popular?: boolean;
  chips?: CourseChip[];
  /** Syllabus field titles shown under “What you'll cover”. Empty hides that panel. */
  coverageFields: string[];
  registerCourseValue: string;
};

export type HeadlineStatSlot = {
  value: number;
  suffix?: string;
  label: string;
};

export type CambridgeDocument = {
  title: string;
  url: string;
  note: string;
};

export type TeachingFacts = {
  subject: string;
  syllabusCode: string;
  level: string;
  /** Display string, e.g. "10+" */
  yearsTeaching: string;
  freeOrientation: boolean;
  schedule: {
    main: string[];
    extra: string[];
    // TODO(client): class times, e.g. "Saturday & Sunday, 10:00 am – 12:00 pm"
    times: string | null;
  };
  fees: {
    from: number;
    to: number;
    currency: string;
    // TODO(client): confirm the fee is monthly; flips the "/ month" label on.
    perMonthConfirmed: boolean;
    // TODO(client): confirm what sets the price (campus, online vs in person).
    note: string;
  };
  networks: { name: string; url: string | null }[];
  batchesPerCampus: number;
  batchSize: { min: number; max: number; show: boolean };
  online: { platform: string; url: string | null };
  resultsSummary: string;
  // TODO(client): A* / distinction counts per session (null hides the number).
  aStarCount: number | null;
  // TODO(client): schools he has taught at, with permission to show names.
  schoolsTaught: string[];
  /** Listed on SKH's public site. TODO(client): set show to true once Sir Khurram confirms them. */
  honours: { show: boolean; distinctionYears: number[]; award: string };
};

export const siteConfig = {
  teacher: {
    name: "Sir Khurram Hussain",
    title: "Cambridge O Level Islamiyat (2058)",
    publicListingNote: "SKH’s public faculty listing places him under Islamiyat.",
  },
  /** Admissions facts supplied by the client (Dec 2026). Null or empty fields hide their UI. */
  teaching: {
    subject: "O Level Islamiyat",
    syllabusCode: "2058",
    level: "Cambridge O Level",
    yearsTeaching: "10+",
    freeOrientation: true,
    schedule: { main: ["Saturday", "Sunday"], extra: ["Friday"], times: null },
    fees: {
      from: 10000,
      to: 15000,
      currency: "Rs",
      perMonthConfirmed: false,
      note: "The exact fee depends on the campus and how you join.",
    },
    networks: [
      { name: "SKH Solutions", url: "https://www.skh.com.pk/" },
      { name: "Veritas", url: null },
    ],
    batchesPerCampus: 2,
    batchSize: { min: 200, max: 300, show: false },
    online: { platform: "Aark Academy", url: "https://aark-academy.learn360lms.com/" },
    resultsSummary: "A long record of A* and distinction students in O Level Islamiyat.",
    aStarCount: null,
    schoolsTaught: [],
    honours: {
      show: false,
      distinctionYears: [2012, 2016, 2018, 2019, 2020, 2021],
      award: "Shortlisted, Cambridge Dedicated Teacher Awards 2024",
    },
  } satisfies TeachingFacts as TeachingFacts,
  brand: {
    siteName: "Sir Khurram Hussain",
    tagline: "Academic Studio",
  },
  contact: {
    phoneDisplay: "+92 335 7647647",
    phoneTel: "+923357647647",
    email: "contact@skh.com.pk",
    // TODO(client): WhatsApp number in E.164 (enables floating chat button).
    whatsapp: null as string | null,
    web: "https://www.skh.com.pk/",
  },
  campuses: {
    city: "Karachi",
    count: 5,
    // Areas and phones from SKH's own public campus listing. TODO(client): class times and WhatsApp per campus.
    locations: [
      { id: "jauhar", name: "SKH Jauhar", area: "Gulistan-e-Jauhar", network: "SKH Solutions", time: null, phone: { display: "0335 764 7647", tel: "+923357647647" }, whatsapp: null },
      { id: "gulshan", name: "SKH Gulshan", area: "Block 2, Gulshan-e-Iqbal", network: "SKH Solutions", time: null, phone: { display: "0336 764 7647", tel: "+923367647647" }, whatsapp: null },
      { id: "north-nazimabad", name: "SKH North Nazimabad", area: "North Nazimabad", network: "SKH Solutions", time: null, phone: { display: "0334 764 7647", tel: "+923347647647" }, whatsapp: null },
      { id: "bahadurabad", name: "SKH Bahadurabad", area: "Bahadurabad", network: "SKH Solutions", time: null, phone: { display: "0334 764 7648", tel: "+923347647648" }, whatsapp: null },
      { id: "defence", name: "SKH Defence", area: "DHA", network: "SKH Solutions", time: null, phone: { display: "0335 764 7648", tel: "+923357647648" }, whatsapp: null },
      // TODO(client): replace with one row per Veritas campus.
      { id: "veritas", name: "Veritas", area: "All Veritas campuses", network: "Veritas", time: null, phone: null, whatsapp: null },
    ] as Campus[],
    // TODO(client): Set `liveClasses` to true when verified live online classes run (shows “Live online” row).
    liveClasses: null as boolean | null,
  },
  // TODO(client): Optional in-class step durations (titles/bodies default from site copy when null).
  classSteps: null as ClassStep[] | null,
  // TODO(client): Verified headline stats (e.g. years teaching, weekly written practice emphasis).
  stats: null as SiteStat[] | null,
  // TODO(client): Published fee bands per campus or online track.
  fees: null as FeeBand[] | null,
  // TODO(client): Batch days and timings.
  timetable: null as TimetableEntry[] | null,
  // TODO(client): Exam results with session, headline, and source URL.
  results: [] as PublishedResult[],
  // TODO(client): Named testimonials with permission.
  testimonials: [] as Testimonial[],
  socialLinks: {
    // TODO(client): Official social profile URLs.
    facebook: null as string | null,
    instagram: null as string | null,
    youtube: null as string | null,
    linkedin: null as string | null,
    x: null as string | null,
  },
  admissions: {
    // TODO(client): Admissions window — open | waitlist | closed with term label.
    status: null as AdmissionsStatus | null,
    examSessions: ["Cambridge O Level Islamiyat (2058)"] as const,
  },
  // TODO(client): Live batch seat counts for “Next batches” (hide section until populated).
  batches: null as BatchOffering[] | null,
  // Courses on the homepage — extend `coverageFields` / chips when LMS publishes detail.
  courses: [] as CourseOffering[],
  headlineStats: {
    yearsTeaching: { value: 10, suffix: "+", label: "Years teaching Islamiyat" } as HeadlineStatSlot | null,
    campuses: { value: 5, label: "SKH campuses in Karachi" } as HeadlineStatSlot | null,
    syllabusFields: { value: 9, label: "Topics across two papers" } as HeadlineStatSlot | null,
  },
  // Verified Cambridge URLs (HTTP 200 checked at build time in repo notes).
  cambridgeDocuments: [
    {
      title: "Cambridge O Level Islamiyat (2058)",
      url: "https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-o-level-islamiyat-2058/",
      note: "The official course page, with the syllabus for each exam year.",
    },
    {
      title: "Syllabus for 2026 and 2027 (PDF)",
      url: "https://www.cambridgeinternational.org/Images/697279-2026-2027-syllabus.pdf",
      note: "Every topic, set passage and Hadith you can be examined on.",
    },
    {
      title: "Syllabus for 2028 (PDF)",
      url: "https://www.cambridgeinternational.org/Images/744846-2028-syllabus.pdf",
      note: "For students who sit the exam in 2028.",
    },
  ] as CambridgeDocument[],
  /** Set true after client approves scroll statement copy in docs/copy-proposals.md */
  scrollStatementApproved: false,
  /** Approved line under the stats cards. Null renders nothing. See docs/copy-proposals.md */
  statement: null as string | null,
  studyHub: {
    // TODO(client): Price label for locked lectures (e.g. "PKR …") — hidden when null.
    lectureUnlockPrice: null as string | null,
    // TODO(client): Override paper level labels; defaults from data/papers.ts.
    paperLevels: null as { id: string; label: string }[] | null,
  },
  studyCompanions: LIBRARY_TITLES.map((t) => ({
    no: t.no,
    title: t.title,
    series: t.series,
  })),
  lms: {
    studentLoginUrl: "https://aark-academy.learn360lms.com/",
    portalPath: "/portal/login",
  },
  goodToKnow:
    "Fees shown are a guide and are confirmed with you when you join. Companion books are published by SKH and are separate from Cambridge’s own documents.",
} as const;

/** Renders a block only when the underlying fact exists (no placeholders). */
export function hasCampusList(): boolean {
  return siteConfig.campuses.locations.length > 0;
}

export function hasLiveOnlineClasses(): boolean {
  return siteConfig.campuses.liveClasses === true;
}

export function hasAdmissionsOpen(): boolean {
  return siteConfig.admissions.status?.status === "open";
}

export function hasBatches(): boolean {
  return Array.isArray(siteConfig.batches) && siteConfig.batches.length > 0;
}

export function hasStats(): boolean {
  return Array.isArray(siteConfig.stats) && siteConfig.stats.length > 0;
}

export function hasFees(): boolean {
  return Array.isArray(siteConfig.fees) && siteConfig.fees.length > 0;
}

export function hasTimetable(): boolean {
  return Array.isArray(siteConfig.timetable) && siteConfig.timetable.length > 0;
}

export function hasResults(): boolean {
  return siteConfig.results.length > 0;
}

export function hasTestimonials(): boolean {
  return siteConfig.testimonials.length > 0;
}

export function hasWhatsApp(): boolean {
  return Boolean(siteConfig.contact.whatsapp);
}

export function whatsAppChatUrl(): string | null {
  const n = siteConfig.contact.whatsapp;
  if (!n) return null;
  return `https://wa.me/${n.replace(/\D/g, "")}`;
}
