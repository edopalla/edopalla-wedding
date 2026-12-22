"use client";

import { useState, type FormEvent } from "react";
import { inquiryEndpoint, trapField } from "@/lib/inquiry";
import { EmailLink } from "./sections/contact";

type Status = "idle" | "sending" | "sent" | "failed";

const fields = [
  { name: "names", label: "Your names", type: "text", autoComplete: "name", required: true },
  { name: "email", label: "Email", type: "email", autoComplete: "email", required: true },
  { name: "date", label: "Date, or an approximate one", type: "text", autoComplete: "off", required: true },
  { name: "place", label: "Where you are getting married", type: "text", autoComplete: "off", required: false },
] as const;

const inputClass =
  "w-full border-b border-current bg-transparent py-2 font-display text-display-sm outline-offset-4";

async function submitInquiry(form: HTMLFormElement) {
  const response = await fetch(inquiryEndpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(Object.fromEntries(new FormData(form))),
    signal: AbortSignal.timeout(20_000),
  });
  return response.ok;
}

export function InquiryForm() {
  const [status, setStatus] = useState<Status>("idle");

  const send = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    const sent = await submitInquiry(event.currentTarget).catch(() => false);
    setStatus(sent ? "sent" : "failed");
  };

  if (status === "sent") {
    return (
      <p role="status" className="font-display text-display-lg text-balance">
        Thank you. Your message is on its way and I&rsquo;ll reply by email.
      </p>
    );
  }

  return (
    <form onSubmit={send} className="flex flex-col gap-8">
      {fields.map((field) => (
        <label key={field.name} className="flex flex-col gap-1">
          <span>{field.label}</span>
          <input
            name={field.name}
            type={field.type}
            autoComplete={field.autoComplete}
            required={field.required}
            className={inputClass}
          />
        </label>
      ))}
      <label className="flex flex-col gap-1">
        <span>Tell me about the two of you</span>
        <textarea name="message" rows={5} required className={`${inputClass} resize-y`} />
      </label>
      <input name={trapField} type="text" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <button type="submit" aria-disabled={status === "sending"} className="button-ink self-start">
        {status === "sending" ? "Sending" : "Send"}
      </button>
      {status === "failed" && (
        <p role="alert">
          Your message wasn&rsquo;t sent. Please try again, or write to <EmailLink />
        </p>
      )}
    </form>
  );
}
