"use client";

import { useState } from "react";
import EventCard from "../components/EventCard";
import { categories, events } from "../data";
import type { Category } from "../data";

export default function EventsPage() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");
  const filteredEvents = selectedCategory === "All"
    ? events
    : events.filter((event) => event.category === selectedCategory);

  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-sky-700">Plan your festival</p>
        <h1 className="mt-2 text-4xl font-extrabold text-slate-900">Explore events</h1>
        <p className="mt-3 text-slate-600">Find your next challenge, learn a new skill or see what the AIUB community is building.</p>
      </div>

      <div className="mt-8 flex flex-wrap gap-2" aria-label="Filter events by category">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setSelectedCategory(category)}
            aria-pressed={selectedCategory === category}
            className={selectedCategory === category
              ? "rounded-full border border-blue-600 bg-blue-600 px-4 py-2 text-sm font-semibold text-white"
              : "rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-blue-600 hover:text-blue-700"}
          >
            {category}
          </button>
        ))}
      </div>

      <p className="mt-6 text-sm text-slate-500">Showing {filteredEvents.length} events</p>
      <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredEvents.map((event) => <EventCard key={event.id} event={event} />)}
      </div>
    </main>
  );
}
