import Link from "next/link";
import EventCard from "./components/EventCard";
import { events } from "./data";

const featuredEvents = events.slice(0, 3);
const availableSeats = events.reduce((total, event) => total + event.seats - event.booked, 0);

const stats = [
  { label: "Featured events", value: events.length },
  { label: "Event categories", value: 3 },
  { label: "Seats available", value: availableSeats },
];

export default function TechFestHomePage() {
  return (
    <main>
      <section className="mx-auto max-w-7xl px-6 pt-10 md:pt-14">
        <div className="overflow-hidden rounded-2xl bg-gradient-to-r from-sky-600 to-indigo-700 px-7 py-12 text-white shadow-lg md:px-12 md:py-16">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-sky-100">American International University-Bangladesh</p>
          <h1 className="max-w-3xl text-4xl font-extrabold leading-tight md:text-5xl">
            Ideas become reality at AIUB Tech Fest 2026.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-sky-100 md:text-lg">
            Join a community of makers, designers and problem solvers for four days of technology, creativity and collaboration.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/techfest/register" className="rounded-lg bg-white px-5 py-3 text-sm font-bold text-indigo-700 transition hover:bg-sky-50">
              Register now
            </Link>
            <Link href="/techfest/events" className="rounded-lg border border-white/50 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10">
              Explore events
            </Link>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm text-slate-500">{stat.label}</p>
              <p className="mt-2 text-3xl font-bold text-slate-900">{stat.value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-sky-700">Save your spot</p>
            <h2 className="mt-2 text-3xl font-bold text-slate-900">Featured events</h2>
          </div>
          <Link href="/techfest/events" className="text-sm font-semibold text-blue-700 hover:text-blue-900">View all events →</Link>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredEvents.map((event) => <EventCard key={event.id} event={event} />)}
        </div>
      </section>
    </main>
  );
}
