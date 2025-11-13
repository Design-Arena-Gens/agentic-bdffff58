'use client';

import { Creator, CreatorCard } from "./CreatorCard";

type Props = {
  creators: Creator[];
  onSelect: (creator: Creator) => void;
};

const filters = [
  { label: "All creators", value: "all" },
  { label: "Strategy", value: "strategy" },
  { label: "Wellness", value: "wellness" },
  { label: "Video", value: "video" },
  { label: "Music", value: "music" },
];

export function CreatorGrid({ creators, onSelect }: Props) {
  return (
    <section id="featured" className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-3">
          <h2 className="text-3xl font-semibold text-zinc-900 sm:text-4xl">
            Featured creators ready to book
          </h2>
          <p className="max-w-2xl text-sm text-zinc-600">
            Verified pros across content, coaching, and community. Request a
            session in seconds and get confirmed in under 12 hours.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter.value}
              className={`rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-indigo-600`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {creators.map((creator) => (
          <CreatorCard
            key={creator.id}
            creator={creator}
            onSelect={onSelect}
          />
        ))}
      </div>
    </section>
  );
}
