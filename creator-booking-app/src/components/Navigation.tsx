'use client';

import { useState } from "react";
import Link from "next/link";

const navItems = [
  { href: "#featured", label: "Featured" },
  { href: "#collections", label: "Collections" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#testimonials", label: "Stories" },
];

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 text-lg font-semibold">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-600 text-white">
            CB
          </span>
          creatorbook
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium text-zinc-600 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition hover:text-indigo-600"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="#waitlist"
            className="rounded-full border border-zinc-200 px-4 py-2 text-sm font-semibold text-zinc-700 transition hover:border-indigo-200 hover:text-indigo-600"
          >
            I&apos;m a creator
          </Link>
          <Link
            href="#featured"
            className="rounded-full bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            Book now
          </Link>
        </div>
        <button
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 md:hidden"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span className="sr-only">Toggle navigation</span>
          <div className="space-y-1.5">
            <span className="block h-0.5 w-6 bg-zinc-800" />
            <span className="block h-0.5 w-6 bg-zinc-800" />
            <span className="block h-0.5 w-6 bg-zinc-800" />
          </div>
        </button>
      </div>
      {isOpen && (
        <nav className="space-y-1 border-t border-zinc-100 bg-white px-6 py-4 text-sm font-medium text-zinc-600 md:hidden">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="block rounded-xl px-4 py-3 transition hover:bg-indigo-50"
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <div className="flex flex-col gap-3 pt-3">
            <Link
              href="#waitlist"
              className="rounded-full border border-zinc-200 px-4 py-2 text-center text-sm font-semibold text-zinc-700 transition hover:border-indigo-200 hover:text-indigo-600"
              onClick={() => setIsOpen(false)}
            >
              I&apos;m a creator
            </Link>
            <Link
              href="#featured"
              className="rounded-full bg-indigo-600 px-4 py-2 text-center text-sm font-semibold text-white transition hover:bg-indigo-700"
              onClick={() => setIsOpen(false)}
            >
              Book now
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
