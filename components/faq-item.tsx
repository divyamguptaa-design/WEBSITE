"use client";

import { useState } from "react";

type FaqItemProps = {
  question: string;
  answer: string;
};

export function FaqItem({ question, answer }: FaqItemProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="panel rounded-2xl">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
        aria-expanded={open}
      >
        <span className="font-display text-sm font-medium text-white sm:text-base">{question}</span>
        <span className="text-xl text-white/70">{open ? "−" : "+"}</span>
      </button>
      {open ? <div className="border-t border-white/10 px-5 py-4 text-sm leading-7 text-[var(--text-muted)]">{answer}</div> : null}
    </div>
  );
}
