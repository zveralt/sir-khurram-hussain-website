import { siteConfig } from "@/lib/site-config";

const t = siteConfig.teaching;

function formatAmount(n: number): string {
  return n.toLocaleString("en-US");
}

/** "Rs 10,000 – 15,000" (adds "/ month" once the client confirms it is monthly). */
export function feeRangeLabel(): string {
  const range = `${t.fees.currency} ${formatAmount(t.fees.from)} – ${formatAmount(t.fees.to)}`;
  return t.fees.perMonthConfirmed ? `${range} / month` : range;
}

export function feeFromLabel(): string {
  const base = `From ${t.fees.currency} ${formatAmount(t.fees.from)}`;
  return t.fees.perMonthConfirmed ? `${base} / month` : base;
}

export function joinWords(items: string[]): string {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} & ${items[items.length - 1]}`;
}

/** "Saturday & Sunday, extra classes on Friday" */
export function scheduleLabel(): string {
  const main = joinWords(t.schedule.main);
  const extra = t.schedule.extra.length ? `, extra classes on ${joinWords(t.schedule.extra)}` : "";
  return `${main}${extra}`;
}

export function scheduleShort(): string {
  return `${t.schedule.main.map((d) => d.slice(0, 3)).join(" & ")} · extra ${t.schedule.extra
    .map((d) => d.slice(0, 3))
    .join(", ")}`;
}

export function networksLabel(): string {
  return joinWords(t.networks.map((n) => n.name));
}

export function courseLabel(): string {
  return `${t.level} ${t.subject.replace(/^O Level /, "")} (${t.syllabusCode})`;
}

export type WhatsAppIntent = "orientation" | "fees" | "online" | "question";

const INTENT_TEXT: Record<WhatsAppIntent, string> = {
  orientation:
    "Assalam o Alaikum Sir, I found your website and would like to book the free orientation class for O Level Islamiyat.",
  fees: "Assalam o Alaikum Sir, I would like to know the fee for O Level Islamiyat classes.",
  online: "Assalam o Alaikum Sir, I would like to join your O Level Islamiyat classes online on Aark Academy.",
  question: "Assalam o Alaikum Sir, I have a question about your O Level Islamiyat classes.",
};

/** wa.me link with a prefilled message, or null until the client supplies a number. */
export function buildWaLink(intent: WhatsAppIntent, extra?: string): string | null {
  const n = siteConfig.contact.whatsapp;
  if (!n) return null;
  const text = extra ? `${INTENT_TEXT[intent]}\n\n${extra}` : INTENT_TEXT[intent];
  return `https://wa.me/${n.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
}

export const ORIENTATION_HREF = "/#register";
