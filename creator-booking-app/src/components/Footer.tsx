'use client';

const footerLinks = [
  {
    title: "Product",
    items: ["Features", "Creator hub", "Pricing", "Live drops"],
  },
  {
    title: "Company",
    items: ["About", "Press", "Careers", "Contact"],
  },
  {
    title: "Resources",
    items: ["Support", "API access", "Terms", "Privacy"],
  },
];

export function Footer() {
  return (
    <footer className="mt-20 border-t border-zinc-200 bg-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-12 sm:px-10 lg:grid-cols-[280px,1fr] lg:px-16">
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-lg font-semibold text-zinc-900">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
              CB
            </span>
            creatorbook
          </div>
          <p className="text-sm text-zinc-500">
            Premium bookings for creators and fans who value intentional time.
            Host sessions, drops, and async feedback from one dashboard.
          </p>
          <p className="text-xs uppercase tracking-[0.3em] text-zinc-400">
            Built for mobile-first experiences
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-3">
          {footerLinks.map((column) => (
            <div key={column.title} className="space-y-3">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-zinc-500">
                {column.title}
              </h3>
              <ul className="space-y-2 text-sm text-zinc-600">
                {column.items.map((item) => (
                  <li key={item}>
                    <a className="transition hover:text-indigo-600" href="#">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-zinc-100 py-6">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 text-xs text-zinc-400 sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-16">
          <p>© {new Date().getFullYear()} Creatorbook. All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
            <a href="#" className="transition hover:text-indigo-600">
              Terms
            </a>
            <a href="#" className="transition hover:text-indigo-600">
              Privacy
            </a>
            <a href="#" className="transition hover:text-indigo-600">
              Status
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
