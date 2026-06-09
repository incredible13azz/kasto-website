"use client";

import { useState } from "react";

interface Props {
  placeholder?: string;
  buttonLabel?: string;
  label?: string;
}

export default function EmailCapture({
  placeholder = "your@email.com",
  buttonLabel = "Notify me",
  label = "Be first to know when we launch",
}: Props) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  }

  return (
    <div className="max-w-md">
      <p className="text-sm text-[var(--text-secondary)] mb-3">{label}</p>
      {submitted ? (
        <p className="text-sm text-[var(--success)] font-mono">You&apos;re on the list.</p>
      ) : (
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={placeholder}
            required
            className="flex-1 px-4 py-2.5 text-sm bg-[var(--bg-secondary)] border border-[var(--border-default)] rounded-lg text-[var(--text-primary)] placeholder-[var(--text-tertiary)] focus:outline-none focus:border-[var(--accent-primary)] transition-colors"
          />
          <button
            type="submit"
            className="px-4 py-2.5 text-sm font-medium text-white bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] rounded-lg transition-colors whitespace-nowrap"
          >
            {buttonLabel}
          </button>
        </form>
      )}
    </div>
  );
}
