'use client';

import { FormEvent, useState } from "react";

export function WaitlistSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section
      id="waitlist"
      className="rounded-3xl bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-600 px-6 py-12 text-white shadow-xl sm:px-12 lg:px-20"
    >
      <div className="mx-auto flex max-w-4xl flex-col gap-10 lg:flex-row lg:items-center">
        <div className="space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white/80">
            Creators
          </span>
          <h2 className="text-3xl font-semibold sm:text-4xl">
            Turn audiences into premium bookings
          </h2>
          <p className="text-sm text-white/80">
            Apply to host drops, async feedback, or private coaching on Creator
            Book. Our concierge helps you script offers, manage bookings, and
            nurture your community.
          </p>
        </div>
        <form
          onSubmit={handleSubmit}
          className="flex flex-1 flex-col gap-4 rounded-3xl bg-white/10 p-6 backdrop-blur"
        >
          <label className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
            Join the waitlist
            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@brand.com"
              className="mt-3 w-full rounded-2xl border border-white/40 bg-white/20 px-4 py-3 text-sm text-white placeholder:text-white/60 focus:border-white focus:outline-none focus:ring-2 focus:ring-white/60"
            />
          </label>
          <button
            type="submit"
            className="rounded-full bg-white px-6 py-3 text-sm font-semibold uppercase tracking-wide text-indigo-600 transition hover:bg-white/90"
          >
            {submitted ? "Submitted" : "Apply"}
          </button>
          <p className="text-[11px] uppercase tracking-wide text-white/60">
            Concierge onboarding • launch in under 7 days
          </p>
        </form>
      </div>
    </section>
  );
}
