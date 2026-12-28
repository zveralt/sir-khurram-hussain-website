import { buildWaLink } from "@/lib/admissions";
import { siteConfig } from "@/lib/site-config";

export type Booking = {
  name: string;
  role: "student" | "parent";
  phone: string;
  email: string;
  mode: "campus" | "online";
  /** Campus id, or empty for any campus. */
  campus: string;
  /** Empty means either day. */
  day: string;
  note: string;
  course?: string;
  source: string;
};

export type BookingResult =
  | { status: "sent"; via: "whatsapp" | "form" }
  | { status: "rejected"; message: string }
  /** Nothing was delivered. `details` is what the person typed, ready to email. */
  | { status: "undelivered"; details: string };

export function campusName(id: string): string {
  return siteConfig.campuses.locations.find((l) => l.id === id)?.name ?? "";
}

export function whereLabel(b: Pick<Booking, "mode" | "campus">): string {
  return b.mode === "online"
    ? `Online (${siteConfig.teaching.online.platform})`
    : `On campus, ${campusName(b.campus) || "any campus"}`;
}

/** Sends a free class booking: by WhatsApp once a number is set, otherwise through the site. */
export async function sendBooking(b: Booking): Promise<BookingResult> {
  const details = [
    `Name: ${b.name} (${b.role})`,
    `WhatsApp: ${b.phone}`,
    b.email ? `Email: ${b.email}` : "",
    `Joining: ${whereLabel(b)}`,
    b.day ? `Preferred day: ${b.day}` : "",
    b.note ? `Note: ${b.note}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const wa = buildWaLink("orientation", details);
  if (wa) {
    window.open(wa, "_blank", "noopener,noreferrer");
    return { status: "sent", via: "whatsapp" };
  }

  try {
    const res = await fetch("/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: b.name,
        email: b.email,
        phone: b.phone,
        role: b.role,
        mode: b.mode,
        network: b.mode === "campus" ? campusName(b.campus) : "",
        day: b.day,
        course: b.course || "orientation-islamiyat-2058",
        message: details,
        source: b.source,
      }),
    });
    if (res.ok) return { status: "sent", via: "form" };
    if (res.status >= 500) return { status: "undelivered", details };
    const json = (await res.json()) as { error?: string };
    return { status: "rejected", message: json.error ?? "Something went wrong." };
  } catch {
    return { status: "undelivered", details };
  }
}
