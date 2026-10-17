
"use client";

import { useState, type FormEvent } from "react";

const subjects = [
  "Academic Collaboration",
  "Research Enquiry",
  "Speaking Invitation",
  "General Enquiry",
];

export default function ContactForm() {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setSending(true);
    setStatus("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error("Send failed");

      form.reset();
      setStatus("Message sent successfully. Thank you!");
    } catch {
      setStatus(
        "Message could not be sent. Please try again or email dago@just.edu.so."
      );
    } finally {
      setSending(false);
    }
  }

  const fieldClass =
    "w-full rounded-none border border-ink bg-white px-[13px] py-[11px] text-[0.95rem]";

  return (
    <form onSubmit={handleSubmit} className="max-w-[760px]">
      <label htmlFor="name" className="mb-[6px] block font-semibold">
        Full name
      </label>
      <input
        id="name"
        name="name"
        required
        maxLength={100}
        autoComplete="name"
        className={fieldClass}
      />

      <label htmlFor="email" className="mb-[6px] mt-[18px] block font-semibold">
        Email address
      </label>
      <input
        id="email"
        name="email"
        type="email"
        required
        maxLength={254}
        autoComplete="email"
        className={fieldClass}
      />

      <label htmlFor="subject" className="mb-[6px] mt-[18px] block font-semibold">
        Subject
      </label>
      <select
        id="subject"
        name="subject"
        required
        defaultValue=""
        className={fieldClass}
      >
        <option value="" disabled>Select a subject</option>
        {subjects.map((subject) => (
          <option key={subject} value={subject}>
            {subject}
          </option>
        ))}
      </select>

      <label htmlFor="message" className="mb-[6px] mt-[18px] block font-semibold">
        Message
      </label>
      <textarea
        id="message"
        name="message"
        required
        minLength={10}
        maxLength={5000}
        rows={6}
        className={`${fieldClass} resize-y`}
      />

      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <p className="mt-3 text-[0.92rem] text-muted">
        Your details are used only to respond to your enquiry.
      </p>

      <button
        type="submit"
        disabled={sending}
        className="mt-5 bg-ink px-[26px] py-3 text-[0.95rem] font-semibold text-white hover:bg-accent-ink disabled:cursor-wait disabled:opacity-60"
      >
        {sending ? "Sending…" : "Send Message"}
      </button>

      <p className="mt-4" role="status" aria-live="polite">
        {status}
      </p>
    </form>
  );
}
