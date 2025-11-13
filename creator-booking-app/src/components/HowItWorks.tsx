'use client';

const steps = [
  {
    title: "Discover creators built for you",
    description:
      "Use filters to browse by niche, vibe, and outcome. Every profile is vetted with detailed session formats and availability.",
    icon: "🔍",
  },
  {
    title: "Pick a format and send a request",
    description:
      "Select 1:1, group, or async feedback. Share goals and submit payment hold. Creators get instant push + email alerts.",
    icon: "🗓️",
  },
  {
    title: "Creators confirm, you connect live",
    description:
      "Once accepted, you receive calendar invites, chat access, and session prep. Get recordings and follow-up notes automatically.",
    icon: "✨",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="rounded-3xl border border-zinc-200 bg-white px-6 py-12 shadow-lg sm:px-10 lg:px-16 lg:py-16"
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-10">
        <header className="space-y-3 text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-indigo-500">
            Booking in under 3 minutes
          </p>
          <h2 className="text-3xl font-semibold text-zinc-900 sm:text-4xl">
            End-to-end built for creator-led experiences
          </h2>
          <p className="text-sm text-zinc-600">
            Transparent pricing, instant availability, and tools that keep your
            session flowing—even on mobile.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <article
              key={step.title}
              className="relative flex flex-col gap-4 rounded-3xl border border-zinc-100 bg-zinc-50 p-6 text-left shadow-sm"
            >
              <span className="absolute -top-3 left-6 flex h-12 w-12 items-center justify-center rounded-full border border-white bg-indigo-600 text-xl text-white shadow-lg">
                {index + 1}
              </span>
              <div className="mt-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-2xl">
                {step.icon}
              </div>
              <h3 className="text-lg font-semibold text-zinc-900">
                {step.title}
              </h3>
              <p className="text-sm text-zinc-600">{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
