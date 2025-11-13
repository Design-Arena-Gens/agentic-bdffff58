'use client';

import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { CreatorGrid } from "@/components/CreatorGrid";
import type { Creator } from "@/components/CreatorCard";
import { FeatureHighlights } from "@/components/FeatureHighlights";
import { CreatorCollections } from "@/components/CreatorCollections";
import { HowItWorks } from "@/components/HowItWorks";
import { Testimonials } from "@/components/Testimonials";
import { WaitlistSection } from "@/components/WaitlistSection";
import { Footer } from "@/components/Footer";
import { BookingDrawer } from "@/components/BookingDrawer";

const creators: Creator[] = [
  {
    id: "lina-porter",
    name: "Lina Porter",
    category: "Wellness & Mindfulness",
    price: "$180",
    rating: 4.9,
    reviews: 312,
    bio: "Breathwork coach helping creators cultivate calm launches and sustainable energy.",
    tags: ["Breathwork", "Mindset", "Launch prep"],
    media:
      "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=900&q=80",
    availability: [
      { day: "Fri, Jan 19", time: "11:30 AM PST" },
      { day: "Sat, Jan 20", time: "9:00 AM PST" },
      { day: "Tue, Jan 23", time: "6:30 PM PST" },
      { day: "Wed, Jan 24", time: "12:45 PM PST" },
    ],
  },
  {
    id: "asher-cole",
    name: "Asher Cole",
    category: "Content Systems",
    price: "$220",
    rating: 4.8,
    reviews: 198,
    bio: "Ex-agency strategist building repeatable templates for viral short form video.",
    tags: ["TikTok", "Reels", "Retention"],
    media:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80",
    availability: [
      { day: "Thu, Jan 18", time: "8:00 AM PST" },
      { day: "Fri, Jan 19", time: "1:00 PM PST" },
      { day: "Mon, Jan 22", time: "10:30 AM PST" },
      { day: "Wed, Jan 24", time: "2:30 PM PST" },
    ],
  },
  {
    id: "mira-dawson",
    name: "Mira Dawson",
    category: "Creative Direction",
    price: "$260",
    rating: 5,
    reviews: 154,
    bio: "Directs campaigns for top fashion brands. Feedback labs for visual storytellers.",
    tags: ["Art direction", "Branding", "Fashion"],
    media:
      "https://images.unsplash.com/photo-1475180098004-ca77a66827be?auto=format&fit=crop&w=900&q=80",
    availability: [
      { day: "Sat, Jan 20", time: "12:00 PM PST" },
      { day: "Tue, Jan 23", time: "8:30 AM PST" },
      { day: "Thu, Jan 25", time: "7:00 PM PST" },
      { day: "Fri, Jan 26", time: "11:15 AM PST" },
    ],
  },
  {
    id: "kwame-taylor",
    name: "Kwame Taylor",
    category: "Music Production",
    price: "$140",
    rating: 4.7,
    reviews: 267,
    bio: "Producer for charting rappers offering mix critiques and Ableton project reviews.",
    tags: ["Ableton", "Mixing", "Beatmaking"],
    media:
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=900&q=80",
    availability: [
      { day: "Fri, Jan 19", time: "8:00 PM PST" },
      { day: "Sun, Jan 21", time: "1:00 PM PST" },
      { day: "Mon, Jan 22", time: "6:30 PM PST" },
      { day: "Wed, Jan 24", time: "4:45 PM PST" },
    ],
  },
  {
    id: "aya-fernandez",
    name: "Aya Fernandez",
    category: "Community Strategy",
    price: "$190",
    rating: 4.9,
    reviews: 203,
    bio: "Scaled memberships to 5-figures monthly. Learn retention playbooks for your collective.",
    tags: ["Memberships", "Retention", "Community"],
    media:
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80",
    availability: [
      { day: "Thu, Jan 18", time: "3:00 PM PST" },
      { day: "Sat, Jan 20", time: "10:00 AM PST" },
      { day: "Tue, Jan 23", time: "2:30 PM PST" },
      { day: "Thu, Jan 25", time: "11:45 AM PST" },
    ],
  },
  {
    id: "sean-park",
    name: "Sean Park",
    category: "Brand Partnerships",
    price: "$240",
    rating: 4.8,
    reviews: 321,
    bio: "Negotiated million-dollar sponsorships. Craft branded decks and outbound scripts.",
    tags: ["Pitch decks", "Negotiation", "Brand deals"],
    media:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80",
    availability: [
      { day: "Fri, Jan 19", time: "9:30 AM PST" },
      { day: "Sun, Jan 21", time: "11:00 AM PST" },
      { day: "Tue, Jan 23", time: "4:00 PM PST" },
      { day: "Fri, Jan 26", time: "10:15 AM PST" },
    ],
  },
];

export default function Home() {
  const [selectedCreator, setSelectedCreator] = useState<Creator | null>(null);

  return (
    <div className="min-h-screen bg-zinc-50">
      <Navigation />
      <main className="mx-auto flex max-w-6xl flex-col gap-16 px-4 pb-20 pt-10 sm:px-6 lg:px-8">
        <Hero />
        <CreatorGrid creators={creators} onSelect={setSelectedCreator} />
        <FeatureHighlights />
        <CreatorCollections />
        <HowItWorks />
        <Testimonials />
        <WaitlistSection />
      </main>
      <Footer />
      {selectedCreator ? (
        <BookingDrawer
          creator={selectedCreator}
          onClose={() => setSelectedCreator(null)}
        />
      ) : null}
    </div>
  );
}
