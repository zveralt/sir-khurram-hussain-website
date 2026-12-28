"use client";

import { type CSSProperties, type FormEvent, type ReactNode, useEffect, useRef, useState } from "react";
import { DeliveryFallback } from "@/components/forms/DeliveryFallback";
import { HeroTitle } from "@/components/heroes/HeroCopy";
import { joinWords } from "@/lib/admissions";
import { type Booking, campusName, sendBooking } from "@/lib/enquiry";
import { siteConfig } from "@/lib/site-config";

const t = siteConfig.teaching;
const STEPS = ["You", "Your class", "Our reply"];
const EMPTY: Booking = {
  name: "",
  role: "student",
  phone: "",
  email: "",
  mode: "campus",
  campus: "",
  day: "",
  note: "",
  source: "book-page",
};

function Choice({
  legend,
  name,
  value,
  options,
  onPick,
}: {
  legend: string;
  name: string;
  value: string;
  options: [value: string, label: string][];
  onPick: (v: string) => void;
}) {
  return (
    <fieldset className="booking__choice">
      <legend>{legend}</legend>
      {options.map(([v, label]) => (
        <label key={v}>
          <input type="radio" name={name} value={v} checked={value === v} onChange={() => onPick(v)} />
          <span>{label}</span>
        </label>
      ))}
    </fieldset>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="booking__field">
      <span>{label}</span>
      {children}
    </label>
  );
}

/** The form is the hero: three short steps on one line, then an invitation card. */
export function BookingHero() {
  const [b, setB] = useState(EMPTY);
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<"idle" | "sending" | "whatsapp" | "form">("idle");
  const [problem, setProblem] = useState<{ message?: string; details?: string } | null>(null);
  const form = useRef<HTMLFormElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const set = (part: Partial<Booking>) => setB((was) => ({ ...was, ...part }));
  const sent = status === "whatsapp" || status === "form";

  // /book?campus=gulshan and /book?join=online arrive from the timetable and the online page.
  useEffect(() => {
    const fromLink = () => {
      const q = new URLSearchParams(window.location.search);
      const campus = q.get("campus") ?? "";
      if (campusName(campus)) set({ mode: "campus", campus });
      else if (q.get("join") === "online") set({ mode: "online" });
    };
    fromLink();
  }, []);

  // After a step changes, the reader and the keyboard go to its question.
  useEffect(() => {
    if (!moved.current) return;
    heading.current?.focus({ preventScroll: true });
    const top = heading.current?.closest("header")?.getBoundingClientRect().top ?? 0;
    if (top < 0) window.scrollTo({ top: 0, behavior: "instant" });
  }, [step, sent]);

  function go(to: number) {
    moved.current = true;
    setProblem(null);
    setStep(to);
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === "sending") return;
    if (step < 2) return go(step + 1);
    setStatus("sending");
    setProblem(null);
    const trimmed = { ...b, name: b.name.trim(), phone: b.phone.trim(), email: b.email.trim(), note: b.note.trim() };
    const result = await sendBooking(trimmed);
    if (result.status === "sent") {
      moved.current = true;
      setStatus(result.via);
    } else {
      setStatus("idle");
      setProblem(result.status === "undelivered" ? { details: result.details } : { message: result.message });
    }
  }

  const where = b.mode === "online" ? `Live on ${t.online.platform}` : campusName(b.campus) || "A campus in Karachi";

  if (sent) {
    return (
      <header id="register" className="hero-booking hero-booking--done">
        <div className="invite">
          <p>You’re invited</p>
          <h1 ref={heading} tabIndex={-1}>
            {b.name.trim()}
          </h1>
          <p>to a free O Level Islamiyat class with Sir Khurram Hussain</p>
          <dl>
            <div>
              <dt>Where</dt>
              <dd>{where}</dd>
            </div>
            <div>
              <dt>Day</dt>
              <dd>{b.day || t.schedule.main.join(" or ")}</dd>
            </div>
            <div>
              <dt>Time</dt>
              <dd>We’ll confirm it</dd>
            </div>
          </dl>
        </div>
        <div className="invite__next" role="status">
          <p>
            {status === "whatsapp"
              ? "WhatsApp is open with your details. Press send there, and we’ll reply with your batch and time."
              : `We have your request. We’ll reply on WhatsApp at ${b.phone.trim()} with your batch and time.`}
          </p>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => {
              setB({ ...EMPTY, role: b.role, phone: b.phone, email: b.email });
              setStatus("idle");
              go(0);
            }}
          >
            Book for another student
          </button>
        </div>
      </header>
    );
  }

  return (
    <header id="register" className="hero-booking">
      <div className="hero-booking__title">
        <HeroTitle title="Your first class" accent="is on us." />
      </div>
      <ol className="booking__line" style={{ "--at": step } as CSSProperties}>
        {STEPS.map((name, i) => (
          <li key={name} data-state={i < step ? "done" : i === step ? "now" : undefined} aria-current={i === step ? "step" : undefined}>
            {i < step ? (
              <button type="button" onClick={() => go(i)}>
                {name}
                <span className="sr-only">, go back and change</span>
              </button>
            ) : (
              <span>{name}</span>
            )}
          </li>
        ))}
      </ol>
      <form ref={form} onSubmit={onSubmit} className="booking" key={step}>
        <h2 ref={heading} tabIndex={-1}>
          <span className="sr-only">Step {step + 1} of 3. </span>
          {["Who is the class for?", "Where will you join?", "Where should we reply?"][step]}
        </h2>
        <div className="booking__fields">
          {step === 0 ? (
            <>
              <Field label="Student’s full name">
                <input
                  required
                  name="name"
                  type="text"
                  autoComplete="name"
                  pattern=".*\S.*"
                  title="Please type the student’s name"
                  value={b.name}
                  onChange={(e) => set({ name: e.target.value })}
                />
              </Field>
              <Choice
                legend="Who is filling this in?"
                name="role"
                value={b.role}
                options={[
                  ["student", "I’m the student"],
                  ["parent", "I’m a parent"],
                ]}
                onPick={(v) => set({ role: v as Booking["role"] })}
              />
            </>
          ) : null}
          {step === 1 ? (
            <>
              <Choice
                legend="How will you join?"
                name="mode"
                value={b.mode}
                options={[
                  ["campus", "On campus"],
                  ["online", "Online"],
                ]}
                onPick={(v) => set({ mode: v as Booking["mode"] })}
              />
              {b.mode === "campus" ? (
                <Choice
                  legend="Which campus?"
                  name="campus"
                  value={b.campus}
                  options={[["", "Any campus"], ...siteConfig.campuses.locations.map((c): [string, string] => [c.id, c.name])]}
                  onPick={(v) => set({ campus: v })}
                />
              ) : null}
              <Choice
                legend="Which day suits you?"
                name="day"
                value={b.day}
                options={[["", "Either"], ...t.schedule.main.map((d): [string, string] => [d, d])]}
                onPick={(v) => set({ day: v })}
              />
            </>
          ) : null}
          {step === 2 ? (
            <>
              <Field label="WhatsApp number">
                <input
                  required
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+92 3xx xxxxxxx"
                  pattern="[+0-9 \(\)\-]{10,18}"
                  title="Include your country code, e.g. +92 300 1234567"
                  value={b.phone}
                  onChange={(e) => set({ phone: e.target.value })}
                />
              </Field>
              <Field label="Email (optional)">
                <input name="email" type="email" autoComplete="email" value={b.email} onChange={(e) => set({ email: e.target.value })} />
              </Field>
              <Field label="Anything we should know? (optional)">
                <input
                  name="note"
                  type="text"
                  maxLength={500}
                  placeholder="Exam session, weak topics, target grade"
                  value={b.note}
                  onChange={(e) => set({ note: e.target.value })}
                />
              </Field>
            </>
          ) : null}
          {problem ? (
            problem.details ? (
              <DeliveryFallback details={problem.details} />
            ) : (
              <p role="alert">{problem.message}</p>
            )
          ) : null}
          <div className="booking__go">
            <button type="submit" className={`btn ${step === 2 ? "btn-primary" : "btn-ghost"}`} disabled={status === "sending"}>
              {step < 2 ? "Next" : status === "sending" ? "Sending…" : "Book my free class"}
            </button>
            {step > 0 ? (
              <button type="button" className="pg-link" onClick={() => go(step - 1)}>
                Back
              </button>
            ) : null}
            {step === 2 ? (
              <p>
                We only use your number to arrange classes. See the{" "}
                <a className="link-u" href="/privacy">
                  privacy policy
                </a>
                .
              </p>
            ) : (
              <p>{step === 0 ? "Three short steps. It takes a minute." : `Classes are on ${joinWords(t.schedule.main)}.`}</p>
            )}
          </div>
        </div>
      </form>
    </header>
  );
}
