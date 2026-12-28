"use client";

import { CheckCircle2, ChevronDown, Clock, Loader2 } from "lucide-react";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { NextBatchesCard, ENQUIRY_BATCH_STORAGE_KEY } from "@/components/sections/NextBatchesCard";
import { ENQUIRY_COURSE_STORAGE_KEY } from "@/lib/enquiry-course";
import { hasBatches } from "@/lib/site-config";
import { DeliveryFallback } from "@/components/forms/DeliveryFallback";
import { siteConfig } from "@/lib/site-config";
import { sendBooking } from "@/lib/enquiry";
import { onJoinWay } from "@/lib/join-way";

const t = siteConfig.teaching;

type Props = {
  sectionId?: string;
  inquirySource?: string;
};

export function EnrollmentSection({
  sectionId = "register",
  inquirySource = "home-enrollment-section",
}: Props) {
  const [status, setStatus] = useState<"idle" | "loading" | "error" | "success">("idle");
  const [message, setMessage] = useState<string | null>(null);
  /** The typed details, kept for the email link when delivery fails. */
  const [undelivered, setUndelivered] = useState<string | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const [course, setCourse] = useState("");
  const [role, setRole] = useState<"student" | "parent">("student");
  const [mode, setMode] = useState<"campus" | "online">("campus");
  const [campus, setCampus] = useState("");
  const [more, setMore] = useState(false);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => onJoinWay(setMode), []);

  useEffect(() => {
    const applyBatch = (label: string) => {
      setCourse("skh-campus");
      if (messageRef.current) {
        const prefix = `Batch: ${label}\n`;
        if (!messageRef.current.value.startsWith(prefix)) {
          messageRef.current.value = `${prefix}${messageRef.current.value}`.trim();
        }
      }
    };
    try {
      const raw = sessionStorage.getItem(ENQUIRY_BATCH_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { label?: string };
        if (parsed.label) applyBatch(parsed.label);
      }
    } catch {
      /* ignore */
    }
    const onBatch = (e: Event) => {
      const detail = (e as CustomEvent<{ label?: string }>).detail;
      if (detail?.label) applyBatch(detail.label);
    };
    window.addEventListener("enquiry-batch-selected", onBatch);
    return () => window.removeEventListener("enquiry-batch-selected", onBatch);
  }, []);

  useEffect(() => {
    const applyCourse = (value: string) => setCourse(value);
    try {
      const raw = sessionStorage.getItem(ENQUIRY_COURSE_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { value?: string };
        if (parsed.value) applyCourse(parsed.value);
      }
    } catch {
      /* ignore */
    }
    const onCourse = (e: Event) => {
      const detail = (e as CustomEvent<{ value?: string }>).detail;
      if (detail?.value) applyCourse(detail.value);
    };
    window.addEventListener("enquiry-course-selected", onCourse);
    return () => window.removeEventListener("enquiry-course-selected", onCourse);
  }, []);

  // The form collapses on success, so bring the result back into view.
  useEffect(() => {
    if (status === "success" || status === "error") {
      const id = setTimeout(() => {
        resultRef.current?.scrollIntoView({ block: "center", behavior: "instant" });
      }, 60);
      return () => clearTimeout(id);
    }
  }, [status]);

  async function handleEnrollmentSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setMessage(null);
    setUndelivered(null);
    const form = e.currentTarget;
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const result = await sendBooking({
      name: get("name"),
      role,
      phone: get("phone"),
      email: get("email"),
      mode,
      campus,
      day: get("day"),
      note: get("message"),
      course,
      source: inquirySource,
    });
    if (result.status === "sent") {
      setStatus("success");
      setMessage(
        result.via === "whatsapp"
          ? "WhatsApp is open with your details. Press send and we’ll reply with your batch."
          : "Request received. We’ll reply on WhatsApp with your batch and timing.",
      );
      form.reset();
      return;
    }
    setStatus("error");
    if (result.status === "undelivered") setUndelivered(result.details);
    else setMessage(result.message);
  }

  const fieldClass = `enquire-premium__input${status === "error" ? " enquire-premium__input--error" : ""}`;

  return (
    <section
      id={sectionId}
      className="section-anchor section-premium enquire-premium story-form"
    >
      <div className="shell section-premium__shell">
        <div className="enquire-premium__layout">
          <div className="enquire-premium__copy">
            <h2 className="section-premium__title enquire-premium__title font-display font-semibold">
              <span className="section-premium__title-line">Your first class</span>{" "}
              <span className="section-premium__title-accent">is on us.</span>
            </h2>
            <p className="enquire-premium__lede">
              Send your details. Sir Khurram’s team replies on WhatsApp with your batch and how to join.
            </p>
            <ol className="orientation-steps">
              <li>
                <span className="orientation-steps__n">1</span>
                Send the form. It takes a minute.
              </li>
              <li>
                <span className="orientation-steps__n">2</span>
                We reply on WhatsApp with your batch and timing.
              </li>
              <li>
                <span className="orientation-steps__n">3</span>
                Attend the free orientation class, then decide.
              </li>
            </ol>
          </div>

          <div className="enquire-premium__aside">
            {hasBatches() ? <NextBatchesCard /> : null}
            <div
              className="section-premium__glass-card enquire-premium__form-card"
            >
              {status === "success" ? (
                <div ref={resultRef} className="enquire-premium__success" role="status">
                  <span className="enquire-premium__success-icon" aria-hidden>
                    <CheckCircle2 className="h-6 w-6" />
                  </span>
                  <p className="text-fg font-display text-lg font-semibold">{message}</p>
                  <button type="button" className="btn btn-ghost mt-2" onClick={() => setStatus("idle")}>
                    Book for another student
                  </button>
                </div>
              ) : (
                <form onSubmit={handleEnrollmentSubmit}>
                  <div className="enquire-premium__field">
                    <span className="enquire-premium__field-label">Who’s joining?</span>
                    <div className="orientation-toggle" role="radiogroup" aria-label="Who is filling this form">
                      {(["student", "parent"] as const).map((r) => (
                        <button
                          key={r}
                          type="button"
                          role="radio"
                          aria-checked={role === r}
                          className={`orientation-toggle__opt${role === r ? " is-active" : ""}`}
                          onClick={() => setRole(r)}
                        >
                          {r === "student" ? "I’m the student" : "I’m a parent"}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="orientation-grid">
                    <div className="enquire-premium__field">
                      <label htmlFor="enroll-name" className="enquire-premium__field-label">
                        Student’s full name
                      </label>
                      <input id="enroll-name" className={fieldClass} placeholder="Full name" required type="text" name="name" autoComplete="name" />
                    </div>
                    <div className="enquire-premium__field">
                      <label htmlFor="enroll-phone" className="enquire-premium__field-label">
                        WhatsApp number
                      </label>
                      <input
                        id="enroll-phone"
                        className={fieldClass}
                        placeholder="+92 3xx xxxxxxx"
                        required
                        type="tel"
                        name="phone"
                        autoComplete="tel"
                        pattern="[+0-9 \(\)\-]{10,18}"
                        title="Include your country code, e.g. +92 300 1234567"
                      />
                    </div>
                  </div>
                  <div className="enquire-premium__field">
                    <span className="enquire-premium__field-label">How will you join?</span>
                    <div className="orientation-toggle" role="radiogroup" aria-label="How will you join">
                      {(["campus", "online"] as const).map((m) => (
                        <button
                          key={m}
                          type="button"
                          role="radio"
                          aria-checked={mode === m}
                          className={`orientation-toggle__opt${mode === m ? " is-active" : ""}`}
                          onClick={() => setMode(m)}
                        >
                          {m === "campus" ? "On campus" : "Online"}
                        </button>
                      ))}
                    </div>
                  </div>
                  {mode === "campus" ? (
                    <div className="enquire-premium__field">
                      <label htmlFor="enroll-network" className="enquire-premium__field-label">
                        Campus
                      </label>
                      <div className="enquire-premium__select-wrap">
                        <select
                          id="enroll-network"
                          name="network"
                          className="enquire-premium__input"
                          value={campus}
                          onChange={(e) => setCampus(e.target.value)}
                        >
                          <option value="">Any campus</option>
                          {siteConfig.campuses.locations.map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.name}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="enquire-premium__select-chevron h-4 w-4" aria-hidden />
                      </div>
                    </div>
                  ) : null}
                  <details className="enquire-more" open={more} onToggle={(e) => setMore(e.currentTarget.open)}>
                    <summary>Add an email, a day or a note (optional)</summary>
                    <div className="orientation-grid">
                      <div className="enquire-premium__field">
                        <label htmlFor="enroll-email" className="enquire-premium__field-label">
                          Email
                        </label>
                        <input id="enroll-email" className={fieldClass} placeholder="name@domain.com" type="email" name="email" onInvalid={() => setMore(true)} autoComplete="email" />
                      </div>
                      <div className="enquire-premium__field">
                        <label htmlFor="enroll-day" className="enquire-premium__field-label">
                          Preferred day
                        </label>
                        <div className="enquire-premium__select-wrap">
                          <select id="enroll-day" name="day" className="enquire-premium__input" defaultValue="">
                            <option value="">Either</option>
                            {t.schedule.main.map((d) => (
                              <option key={d} value={d}>
                                {d}
                              </option>
                            ))}
                          </select>
                          <ChevronDown className="enquire-premium__select-chevron h-4 w-4" aria-hidden />
                        </div>
                      </div>
                    </div>
                    <div className="enquire-premium__field">
                      <label htmlFor="enroll-message" className="enquire-premium__field-label">
                        Anything we should know?
                      </label>
                      <textarea
                        ref={messageRef}
                        id="enroll-message"
                        name="message"
                        rows={2}
                        className="enquire-premium__input resize-y min-h-[4.5rem]"
                        placeholder="Exam session, weak topics, target grade"
                      />
                    </div>
                  </details>
                  {status === "error" ? (
                    <div ref={resultRef} className="mb-4">
                      {undelivered ? (
                        <DeliveryFallback details={undelivered} />
                      ) : (
                        <p className="text-sm text-fg" role="alert">
                          {message}
                        </p>
                      )}
                    </div>
                  ) : null}
                  <button type="submit" className="btn btn-primary enquire-premium__submit" disabled={status === "loading"}>
                    {status === "loading" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                        Sending…
                      </>
                    ) : (
                      <>
                        Book my free class <span className="arrow">→</span>
                      </>
                    )}
                  </button>
                  <p className="enquire-premium__note">
                    <Clock className="enquire-premium__note-icon" aria-hidden />
                    <span>
                      We only use your number to arrange classes. See the{" "}
                      <a className="section-premium__link" href="/privacy">
                        privacy policy
                      </a>
                      .
                    </span>
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
