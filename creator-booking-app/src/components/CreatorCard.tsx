'use client';

type AvailabilitySlot = {
  day: string;
  time: string;
};

export type Creator = {
  id: string;
  name: string;
  category: string;
  price: string;
  rating: number;
  reviews: number;
  bio: string;
  tags: string[];
  media: string;
  availability: AvailabilitySlot[];
};

type Props = {
  creator: Creator;
  onSelect: (creator: Creator) => void;
};

export function CreatorCard({ creator, onSelect }: Props) {
  return (
    <article
      className="flex h-full flex-col rounded-3xl border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
      role="button"
      tabIndex={0}
      onClick={() => onSelect(creator)}
      onKeyDown={(event) => {
        if (event.key === "Enter") {
          onSelect(creator);
        }
      }}
    >
      <div className="h-60 overflow-hidden rounded-t-3xl">
        <img
          src={creator.media}
          alt={creator.name}
          className="h-full w-full object-cover transition duration-500 hover:scale-110"
        />
      </div>
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-zinc-900">
              {creator.name}
            </h3>
            <p className="text-sm text-zinc-500">{creator.category}</p>
          </div>
          <div className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
            {creator.price}
          </div>
        </div>

        <p className="flex-1 text-sm leading-6 text-zinc-600">{creator.bio}</p>

        <div className="flex flex-wrap gap-2">
          {creator.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-600"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between border-t border-zinc-100 pt-4 text-sm text-zinc-500">
          <div className="flex items-center gap-1">
            <span className="text-amber-500">★</span>
            <span className="font-semibold text-zinc-700">{creator.rating}</span>
            <span>({creator.reviews})</span>
          </div>
          <span>
            {creator.availability[0]?.day} • {creator.availability[0]?.time}
          </span>
        </div>
      </div>
    </article>
  );
}
