'use client';

import Link from "next/link";

const stats = [
  { label: "Creators onboard", value: "3,200+" },
  { label: "Avg. response time", value: "4h" },
  { label: "Total bookings", value: "58k" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-blue-500 to-purple-600 px-6 py-12 text-white shadow-lg sm:px-12 lg:grid lg:grid-cols-[3fr,2fr] lg:items-center lg:gap-10 lg:py-20">
      <div className="relative z-10 space-y-10">
        <div className="inline-flex items-center gap-3 rounded-full bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur">
          <span className="flex h-2 w-2 rounded-full bg-emerald-400" />
          Book live sessions with top creators
        </div>
        <div className="space-y-6">
          <h1 className="text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
            Your personal doorway to creators you love.
          </h1>
          <p className="text-lg text-white/80 sm:max-w-xl">
            Discover, connect, and book 1:1 or group sessions with influencers,
            coaches, and experts across every niche. Built for fans craving
            access and creators growing premium communities.
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Link
            href="#featured"
            className="rounded-full bg-white px-6 py-3 text-base font-semibold text-indigo-600 transition hover:bg-white/90"
          >
            Explore creators
          </Link>
          <Link
            href="#how-it-works"
            className="rounded-full border border-white/40 px-6 py-3 text-base font-semibold transition hover:bg-white/10"
          >
            How booking works
          </Link>
        </div>
        <dl className="grid gap-6 rounded-2xl bg-white/10 p-6 shadow-lg backdrop-blur sm:grid-cols-3">
          {stats.map((item) => (
            <div key={item.label} className="space-y-1">
              <dt className="text-xs uppercase tracking-wide text-white/60">
                {item.label}
              </dt>
              <dd className="text-2xl font-semibold">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="relative mt-10 rounded-3xl bg-white/10 p-6 shadow-2xl backdrop-blur lg:mt-0">
        <div className="rounded-2xl border border-white/30 bg-gradient-to-br from-white/20 to-white/5 p-6 backdrop-blur">
          <div className="space-y-6">
            <div>
              <p className="text-sm font-medium text-white/70">Up next</p>
              <h2 className="text-2xl font-semibold">Creator spotlight</h2>
            </div>
            <div className="space-y-3 rounded-2xl bg-white/10 p-4">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 overflow-hidden rounded-full border-2 border-white">
                  <img
                    src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=120&q=80"
                    alt="Creator portrait"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm font-medium text-white/70">
                    Wellness & Mindfulness
                  </p>
                  <p className="text-lg font-semibold">Lina Porter</p>
                </div>
              </div>
              <p className="text-sm text-white/70">
                Exclusive breathwork and mindset session going live in 3 hours.
              </p>
            </div>
            <div className="rounded-2xl bg-white/10 p-4 text-sm text-white/80">
              <p>“Agentic streamlined my live coaching drops—my fans book in minutes.”</p>
              <p className="mt-4 font-semibold">– Lina, 140k subscribers</p>
            </div>
          </div>
        </div>
        <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-violet-500/40 blur-3xl lg:-right-16 lg:-top-16" />
      </div>
    </section>
  );
}
