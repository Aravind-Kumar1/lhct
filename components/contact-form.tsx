"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Mail, Send } from "lucide-react";
import { TRUST_INFO } from "@/lib/trust-data";

const SUBJECT_OPTIONS = [
  "General Inquiry",
  "Donation & Sponsorship",
  "Volunteering & Visits",
  "Prayer Request",
];

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState(SUBJECT_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, subject, message }),
      });

      const data = (await res.json()) as { error?: string; success?: boolean };
      if (!res.ok) {
        setError(data.error ?? "Unable to send your message right now.");
      } else {
        setSubmitted(true);
        setName("");
        setEmail("");
        setPhone("");
        setMessage("");
      }
    } catch {
      setError("Network error while sending your message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-3xl border border-sage-tint bg-white p-8 text-center shadow-sm">
        <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-sage-mist text-emerald-brand">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="mt-4 font-serif-display text-2xl font-bold text-emerald-deep">
          Thank You for Reaching Out
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
          Your message has been received by Loving Hands Charitable Trust. For
          urgent assistance, you can also call us directly at{" "}
          <a
            href={TRUST_INFO.phones[1].href}
            className="font-semibold text-emerald-brand underline"
          >
            {TRUST_INFO.phones[1].display}
          </a>
          .
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="rounded-full bg-emerald-brand px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-deep"
          >
            Send Another Message
          </button>
          <a
            href={`mailto:${TRUST_INFO.email}`}
            className="inline-flex items-center gap-2 rounded-full border border-border-pure bg-sage-mist px-6 py-2.5 text-sm font-semibold text-emerald-deep transition hover:bg-sage-tint"
          >
            <Mail className="h-4 w-4 text-emerald-brand" />
            <span>Email Directly</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex h-full flex-col justify-between rounded-3xl border border-border-pure bg-white p-6 shadow-sm sm:p-8 space-y-5"
      noValidate
    >
      <div>
        <h2 className="font-serif-display text-2xl font-bold text-emerald-deep">
          Send Us a Message
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Have a question, donation inquiry, or prayer request? Write to us
          below.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-2xl border border-coral/30 bg-coral-soft px-4 py-3 text-sm font-medium text-coral"
        >
          {error}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-bold uppercase tracking-wider text-slate-600"
          >
            Full Name <span className="text-coral">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="mt-1.5 w-full rounded-2xl border border-border-pure bg-sage-mist/40 px-4 py-3 text-sm text-emerald-deep placeholder:text-slate-400 focus:border-emerald-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-brand/15"
          />
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="block text-xs font-bold uppercase tracking-wider text-slate-600"
          >
            Topic
          </label>
          <select
            id="contact-subject"
            name="subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="mt-1.5 w-full rounded-2xl border border-border-pure bg-sage-mist/40 px-4 py-3 text-sm text-emerald-deep focus:border-emerald-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-brand/15"
          >
            {SUBJECT_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-bold uppercase tracking-wider text-slate-600"
          >
            Email <span className="text-coral">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-1.5 w-full rounded-2xl border border-border-pure bg-sage-mist/40 px-4 py-3 text-sm text-emerald-deep placeholder:text-slate-400 focus:border-emerald-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-brand/15"
          />
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="block text-xs font-bold uppercase tracking-wider text-slate-600"
          >
            Phone <span className="font-normal text-slate-400">(optional)</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98765 43210"
            className="mt-1.5 w-full rounded-2xl border border-border-pure bg-sage-mist/40 px-4 py-3 text-sm text-emerald-deep placeholder:text-slate-400 focus:border-emerald-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-brand/15"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-bold uppercase tracking-wider text-slate-600"
        >
          Message <span className="text-coral">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="How can we pray for you or help you get involved?"
          className="mt-1.5 w-full rounded-2xl border border-border-pure bg-sage-mist/40 px-4 py-3 text-sm text-emerald-deep placeholder:text-slate-400 focus:border-emerald-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-brand/15"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-brand px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-deep disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Send className="h-4 w-4 text-sage-tint" />
        <span>{submitting ? "Sending Message..." : "Send Message"}</span>
      </button>
    </form>
  );
}
