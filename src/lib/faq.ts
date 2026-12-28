import { siteConfig } from "@/lib/site-config";
import { feeRangeLabel, networksLabel, scheduleLabel } from "@/lib/admissions";

export type QA = { id: string; q: string; a: string };

const t = siteConfig.teaching;

const orientation: QA = {
  id: "orientation",
  q: "Is the first class free?",
  a: "Yes. Every new student can attend a free orientation class before deciding to join.",
};
const after: QA = {
  id: "after-booking",
  q: "What happens after I book?",
  a: "Sir Khurram’s team replies on WhatsApp with your batch and timing. You attend the free class, and you decide after it.",
};
const parent: QA = {
  id: "parent",
  q: "Can a parent book for a student?",
  a: "Yes. The form asks who is filling it in, so choose “I’m a parent” and add the student’s name.",
};
const schedule: QA = {
  id: "schedule",
  q: "When are the classes?",
  a: `${scheduleLabel()}.${t.schedule.times ? ` ${t.schedule.times}.` : " The exact time depends on your campus."}`,
};
const where: QA = {
  id: "where",
  q: "Where are classes held?",
  a: `At all ${networksLabel()} campuses in Karachi, with ${t.batchesPerCampus} batches at each campus, and online on ${t.online.platform}.`,
};
const fees: QA = { id: "fees", q: "How much is the fee?", a: `${feeRangeLabel()}. ${t.fees.note}` };
const feeConfirm: QA = {
  id: "fee-confirm",
  q: "When is my exact fee confirmed?",
  a: "When the team replies to your booking, before you join. The orientation class itself is free.",
};
const online: QA = {
  id: "online",
  q: "Can I join online?",
  a: `Yes. Sir Khurram teaches live on ${t.online.platform}, so students outside Karachi and outside Pakistan can join.`,
};
const onlineAccess: QA = {
  id: "online-access",
  q: "How do I get into the online class?",
  a: `Book the free class and choose Online. The team replies on WhatsApp with how to join on ${t.online.platform}.`,
};
const syllabus: QA = {
  id: "syllabus",
  q: "Which syllabus does he teach?",
  a: `Cambridge O Level Islamiyat (${t.syllabusCode}), both papers, from the Qur’anic passages to the pillars of Islam.`,
};
const papers: QA = {
  id: "papers",
  q: "How is the exam set out?",
  a: "There are two papers and every student sits both. Each one is 1 hour 30 minutes and carries 50 marks.",
};
const writing: QA = {
  id: "writing",
  q: "How much writing will I do?",
  a: "Some every week. Timed practice comes once a topic is understood, and it continues until exam day.",
};
const books: QA = {
  id: "books",
  q: "Where do I get the companion books?",
  a: "From SKH. The study library on this site shows all thirteen by topic. Call or email SKH for the price and what is in stock.",
};

/** Four quick answers for the home page. */
export const HOME_FAQ: QA[] = [orientation, schedule, fees, online];
export const COURSE_FAQ: QA[] = [syllabus, papers, writing, books];
export const FEES_FAQ: QA[] = [orientation, feeConfirm, schedule, after];
export const ONLINE_FAQ: QA[] = [online, onlineAccess, orientation, fees];

export const FAQ_GROUPS: { id: string; title: string; items: QA[] }[] = [
  { id: "joining", title: "Joining", items: [orientation, after, parent] },
  { id: "classes", title: "Classes and timings", items: [schedule, where, writing] },
  { id: "fee", title: "Fees", items: [fees, feeConfirm] },
  { id: "online-classes", title: "Online", items: [online, onlineAccess] },
  { id: "exam", title: "Exam and books", items: [syllabus, papers, books] },
];
