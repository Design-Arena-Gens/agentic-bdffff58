'use client';

const highlights = [
  {
    title: "Instant payouts",
    description: "Stripe Connect powered payouts hit your account minutes after sessions end.",
    badge: "Finance",
  },
  {
    title: "Mobile backstage",
    description: "Manage acceptances, send prep notes, and launch live rooms from mobile.",
    badge: "On the go",
  },
  {
    title: "Smart reminders",
    description: "Fans receive SMS + email reminders, calendar invites, and custom prep flows.",
    badge: "Automations",
  },
];

export function FeatureHighlights() {
  return (
    <section className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-lg sm:p-10">
      <div className="grid gap-8 md:grid-cols-[1fr,1fr] md:items-center">
        <div className="space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-indigo-600">
            Built for mobile
          </span>
          <h2 className="text-3xl font-semibold text-zinc-900 sm:text-4xl">
            Give fans premium booking flows without losing your vibe
          </h2>
          <p className="text-sm text-zinc-600">
            From DM requests to structured bookings in minutes. Spin up private
            or public drops, cap seats, and keep everything branded from your
            phone.
          </p>
        </div>
        <div className="grid gap-4">
          {highlights.map((highlight) => (
            <article
              key={highlight.title}
              className="rounded-3xl border border-zinc-100 bg-zinc-50 p-5"
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-indigo-500">
                {highlight.badge}
              </span>
              <h3 className="mt-3 text-lg font-semibold text-zinc-900">
                {highlight.title}
              </h3>
              <p className="mt-2 text-sm text-zinc-600">
                {highlight.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
