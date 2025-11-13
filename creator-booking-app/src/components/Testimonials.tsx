'use client';

const testimonials = [
  {
    quote:
      "Booked a 1:1 TikTok strategy session and quadrupled my reach in two weeks. The flow from discovery to booking was so smooth.",
    name: "Jasper Lee",
    role: "Food creator, 420k on TikTok",
    avatar:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=120&q=80",
  },
  {
    quote:
      "I hosted a drop-in songwriting lab and it sold out in hours. The platform handles payments, reminders, everything.",
    name: "Jayne Rivers",
    role: "Indie musician, 82k on IG",
    avatar:
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80",
  },
  {
    quote:
      "As a creative coach, I finally run premium cohorts without juggling spreadsheets. Fans feel the care from first tap.",
    name: "Mara Collins",
    role: "Creative coach, 12k members",
    avatar:
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=120&q=80",
  },
];

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="rounded-3xl bg-gradient-to-b from-zinc-900 to-black px-6 py-12 text-white sm:px-12 lg:px-16 lg:py-16"
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-12">
        <div className="space-y-4 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-white/60">
            Loved by creators
          </p>
          <h2 className="text-3xl font-semibold sm:text-4xl">
            Stories from our booking drops
          </h2>
          <p className="text-sm text-white/70">
            Creators trust us to keep their brand premium while unlocking time
            with fans who care.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <article
              key={item.name}
              className="flex h-full flex-col gap-6 rounded-3xl border border-white/10 bg-white/5 p-6 text-left shadow-lg"
            >
              <p className="text-sm leading-6 text-white/80">“{item.quote}”</p>
              <div className="flex items-center gap-4">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-semibold text-white">
                    {item.name}
                  </p>
                  <p className="text-xs uppercase tracking-wide text-white/60">
                    {item.role}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
