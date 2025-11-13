'use client';

const collections = [
  {
    title: "Launch your channel",
    description: "Workflow reviews, pitch polishing, and monetization strategy.",
    gradient: "from-orange-500 via-pink-500 to-rose-500",
    sessions: ["YouTube audit", "Sponsorship blueprint", "Community funnel"],
  },
  {
    title: "Scale creative business",
    description: "Systems, pricing, and collaborations for high-earning creators.",
    gradient: "from-blue-500 via-indigo-500 to-purple-500",
    sessions: ["Notion workflow", "Pricing lab", "Personal brand revamp"],
  },
  {
    title: "Wellness x artistry",
    description: "Expand the energy behind your craft with mindful flow sessions.",
    gradient: "from-emerald-500 via-teal-500 to-cyan-500",
    sessions: ["Breathwork live", "Energy reset", "Creative reset ritual"],
  },
];

export function CreatorCollections() {
  return (
    <section id="collections" className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold text-zinc-900 sm:text-3xl">
            Pick a collection to unlock
          </h2>
          <p className="max-w-xl text-sm text-zinc-600">
            Curated drops that bundle sessions from top creators so you can hit
            clear outcomes fast. Every collection is limited to keep energy high.
          </p>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full bg-zinc-100 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-zinc-500">
          Weekly drops
        </span>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        {collections.map((collection) => (
          <article
            key={collection.title}
            className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${collection.gradient} text-white shadow-lg`}
          >
            <div className="absolute -top-12 right-12 hidden h-24 w-24 rounded-full bg-white/20 blur-3xl lg:block" />
            <div className="relative flex h-full flex-col justify-between p-8">
              <header className="space-y-4">
                <p className="text-xs uppercase tracking-[0.3em] text-white/70">
                  Collection
                </p>
                <h3 className="text-2xl font-semibold leading-snug">
                  {collection.title}
                </h3>
                <p className="text-sm text-white/80">
                  {collection.description}
                </p>
              </header>
              <ul className="mt-8 space-y-3 text-sm text-white/80">
                {collection.sessions.map((session) => (
                  <li
                    key={session}
                    className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-xs font-semibold text-white">
                      {session
                        .split(" ")
                        .map((word) => word[0])
                        .join("")
                        .slice(0, 2)
                        .toUpperCase()}
                    </span>
                    {session}
                  </li>
                ))}
              </ul>
              <button className="mt-8 w-full rounded-full bg-white py-3 text-sm font-semibold text-zinc-900 transition hover:bg-white/90">
                Secure a spot
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
