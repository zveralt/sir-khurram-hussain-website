import { siteConfig } from "@/lib/site-config";
import { feeRangeLabel, networksLabel, scheduleLabel } from "@/lib/admissions";

export type FaqItem = {
  id: string;
  cat: "Courses" | "Resources" | "Islamiyat" | "Digital" | "Enrolment";
  q: string;
  a: string;
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "lms",
    cat: "Digital",
    q: "Can I log in and start a course on this website?",
    a: "Learner access is through Aark Academy Learn360. Use the Student login link in the header; on-site portal pages link there. When the catalogue is fully connected, enrolment completes on Learn360.",
  },
  {
    id: "prices",
    cat: "Courses",
    q: "How much are the classes?",
    a: `${feeRangeLabel()}. ${siteConfig.teaching.fees.note} The first class is a free orientation.`,
  },
  {
    id: "skh-vs-studio",
    cat: "Enrolment",
    q: "Where does Sir Khurram teach?",
    a: `At all ${networksLabel()} campuses in Karachi, with ${siteConfig.teaching.batchesPerCampus} batches at each campus, and online on ${siteConfig.teaching.online.platform}.`,
  },
  {
    id: "subject",
    cat: "Islamiyat",
    q: "What does Sir Khurram teach?",
    a: `Cambridge O Level Islamiyat (${siteConfig.teaching.syllabusCode}). Classes are on ${scheduleLabel()}.`,
  },
  {
    id: "books",
    cat: "Resources",
    q: "Where are the books and notes?",
    a: "SKH publishes a public index of study companions. Digital purchase and download, when live, will be fulfilled through the LMS — not as instant files on this marketing site.",
  },
  {
    id: "practice",
    cat: "Islamiyat",
    q: "How does written practice fit in?",
    a: "SKH’s public teaching culture emphasises regular written work, composition, and time. The studio intends the same sequence for digital tracks once they are live.",
  },
  {
    id: "enquiry",
    cat: "Enrolment",
    q: "What happens after I book the orientation class?",
    a: "Sir Khurram’s team replies on WhatsApp with your batch and timing. The first class is free, and you decide after it.",
  },
  {
    id: "video",
    cat: "Digital",
    q: "Are video lessons available now?",
    a: "Video, notes, and worksheets are planned as LMS products. They appear in the catalogue when lessons go live on Learn360.",
  },
  {
    id: "good-to-know",
    cat: "Resources",
    q: "Good to know",
    a: siteConfig.goodToKnow,
  },
];

const t = siteConfig.teaching;

/** Short, fact-only answers for the homepage, /fees and /contact. */
export const ADMISSIONS_FAQ: { id: string; q: string; a: string }[] = [
  {
    id: "orientation",
    q: "Is the first class free?",
    a: "Yes. Every new student can attend a free orientation class before deciding to join.",
  },
  {
    id: "schedule",
    q: "When are the classes?",
    a: `${scheduleLabel()}.${t.schedule.times ? ` ${t.schedule.times}.` : " Exact timings depend on your campus."}`,
  },
  {
    id: "fees",
    q: "How much is the fee?",
    a: `${feeRangeLabel()}. ${t.fees.note}`,
  },
  {
    id: "where",
    q: "Where are classes held?",
    a: `At all ${networksLabel()} campuses in Karachi, with ${t.batchesPerCampus} batches at each campus.`,
  },
  {
    id: "online",
    q: "Can my child join online?",
    a: `Yes. Sir Khurram also teaches O Level Islamiyat online on ${t.online.platform}, so students outside Karachi can join.`,
  },
  {
    id: "syllabus",
    q: "Which syllabus does he teach?",
    a: `Cambridge O Level Islamiyat (${t.syllabusCode}), both papers, from Qur’anic passages to the pillars of Islam.`,
  },
];
