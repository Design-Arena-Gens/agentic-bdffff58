'use client';

import { useState } from "react";
import type { Creator } from "./CreatorCard";

type Props = {
  creator: Creator | null;
  onClose: () => void;
};

const sessionTypes = [
  { id: "one-on-one", label: "1:1 Session", duration: "45 min", priceMultiplier: 1 },
  { id: "group", label: "Group Drop", duration: "60 min", priceMultiplier: 1.2 },
  { id: "async", label: "Async Feedback", duration: "24h turnaround", priceMultiplier: 0.6 },
];

export function BookingDrawer({ creator, onClose }: Props) {
  const [selectedSession, setSelectedSession] = useState(sessionTypes[0]);
  const [notes, setNotes] = useState("");
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [email, setEmail] = useState("");

  if (!creator) {
    return null;
  }

  const basePrice = parseFloat(creator.price.replace(/[^0-9.]/g, ""));
  const finalPrice = Math.round(basePrice * selectedSession.priceMultiplier);

  return (
    <div className="fixed inset-0 z-40 flex items-end bg-black/40 backdrop-blur">
      <div className="relative h-[90vh] w-full max-w-lg rounded-t-3xl bg-white p-6 shadow-2xl sm:h-full sm:rounded-3xl sm:p-8">
        <button
          className="absolute right-6 top-6 text-sm font-medium text-zinc-500 hover:text-zinc-900"
          onClick={onClose}
        >
          Close
        </button>
        <header className="mb-6 space-y-3">
          <div className="flex items-center gap-4">
            <img
              src={creator.media}
              alt={creator.name}
              className="h-16 w-16 rounded-2xl object-cover"
            />
            <div>
              <p className="text-xs uppercase tracking-wide text-indigo-500">
                Booking creator
              </p>
              <h2 className="text-xl font-semibold text-zinc-900">
                {creator.name}
              </h2>
              <p className="text-sm text-zinc-500">{creator.category}</p>
            </div>
          </div>
        </header>

        <div className="space-y-6 overflow-y-auto pb-32 pr-1">
          <section className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-zinc-500">
              Session format
            </h3>
            <div className="grid gap-3">
              {sessionTypes.map((option) => (
                <button
                  key={option.id}
                  onClick={() => setSelectedSession(option)}
                  className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left transition ${
                    selectedSession.id === option.id
                      ? "border-indigo-500 bg-indigo-50"
                      : "border-zinc-200 hover:border-indigo-300 hover:bg-indigo-50/40"
                  }`}
                >
                  <div>
                    <p className="text-sm font-semibold text-zinc-900">
                      {option.label}
                    </p>
                    <p className="text-xs text-zinc-500">{option.duration}</p>
                  </div>
                  <span className="text-sm font-semibold text-indigo-600">
                    ${Math.round(basePrice * option.priceMultiplier)}
                  </span>
                </button>
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-zinc-500">
              Pick a slot
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {creator.availability.map((slot) => {
                const normalized = `${slot.day}-${slot.time}`;
                return (
                  <button
                    key={normalized}
                    onClick={() => setSelectedSlot(normalized)}
                    className={`rounded-2xl border px-4 py-3 text-left text-sm transition ${
                      selectedSlot === normalized
                        ? "border-indigo-500 bg-indigo-50 text-indigo-700"
                        : "border-zinc-200 text-zinc-600 hover:border-indigo-300 hover:text-indigo-600"
                    }`}
                  >
                    <p className="font-semibold">{slot.day}</p>
                    <p className="text-xs">{slot.time}</p>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="space-y-3">
            <label className="text-sm font-semibold uppercase tracking-wide text-zinc-500">
              Email for confirmation
              <input
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@email.com"
                className="mt-2 w-full rounded-2xl border border-zinc-200 px-4 py-3 text-sm text-zinc-700 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
              />
            </label>
          </section>

          <section className="space-y-3">
            <label className="text-sm font-semibold uppercase tracking-wide text-zinc-500">
              What should {creator.name.split(" ")[0]} prepare?
              <textarea
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                rows={4}
                placeholder="Share your goals, links, or talking points..."
                className="mt-2 w-full rounded-2xl border border-zinc-200 px-4 py-3 text-sm text-zinc-700 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
              />
            </label>
          </section>
        </div>

        <div className="absolute inset-x-0 bottom-0 space-y-3 border-t border-zinc-100 bg-white p-6 shadow-2xl">
          <div className="flex items-center justify-between text-sm text-zinc-500">
            <span>Session total</span>
            <span className="text-lg font-semibold text-zinc-900">
              ${finalPrice}
            </span>
          </div>
          <button className="w-full rounded-full bg-indigo-600 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-indigo-700">
            Request booking
          </button>
          <p className="text-center text-[11px] text-zinc-400">
            You won&apos;t be charged yet. Creators confirm bookings within 12
            hours.
          </p>
        </div>
      </div>
    </div>
  );
}
