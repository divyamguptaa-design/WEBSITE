"use client";

import { FormEvent, useState } from "react";

type FormState = {
  name: string;
  company: string;
  email: string;
  projectType: string;
  message: string;
};

const initialState: FormState = {
  name: "",
  company: "",
  email: "",
  projectType: "Landing Page + Funnel",
  message: "",
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(result.message || "We couldn't send your request right now.");
      }

      setStatus("success");
      setFeedback(result.message || "Thank you! Our team will shortly get in touch with you.");
      setForm(initialState);
    } catch (error) {
      setStatus("error");
      setFeedback(
        error instanceof Error ? error.message : "We couldn't send your request right now.",
      );
    }
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm text-[#c8d0ff]">
          Name
          <input
            type="text"
            required
            value={form.name}
            onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
            placeholder="Your name"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-white/35 focus:border-[#886fff]"
          />
        </label>
        <label className="space-y-2 text-sm text-[#c8d0ff]">
          Company
          <input
            type="text"
            required
            value={form.company}
            onChange={(event) =>
              setForm((current) => ({ ...current, company: event.target.value }))
            }
            placeholder="Your company"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-white/35 focus:border-[#886fff]"
          />
        </label>
      </div>
      <label className="space-y-2 text-sm text-[#c8d0ff]">
        Work Email
        <input
          type="email"
          required
          value={form.email}
          onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
          placeholder="name@company.com"
          className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-white/35 focus:border-[#886fff]"
        />
      </label>
      <label className="space-y-2 text-sm text-[#c8d0ff]">
        Project Type
        <select
          value={form.projectType}
          onChange={(event) =>
            setForm((current) => ({ ...current, projectType: event.target.value }))
          }
          className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-[#886fff]"
        >
          <option>Landing Page + Funnel</option>
          <option>Brand + Positioning</option>
          <option>Growth Strategy</option>
        </select>
      </label>
      <label className="space-y-2 text-sm text-[#c8d0ff]">
        Message
        <textarea
          rows={5}
          required
          value={form.message}
          onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
          placeholder="Tell us what you're building..."
          className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-white/35 focus:border-[#886fff]"
        />
      </label>
      <button type="submit" disabled={status === "submitting"} className="cta-button w-full disabled:cursor-not-allowed disabled:opacity-70">
        {status === "submitting" ? "Sending..." : "Activate My Launch"}
      </button>
      {feedback ? (
        <div
          className={`rounded-2xl border px-4 py-3 text-sm leading-6 ${
            status === "success"
              ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-100"
              : "border-amber-300/30 bg-amber-300/10 text-amber-50"
          }`}
        >
          {feedback}
        </div>
      ) : null}
    </form>
  );
}
