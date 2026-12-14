import Link from "next/link";
import CategoryBadge from "./CategoryBadge";
import SeatsBar from "./SeatsBar";
import type { Event } from "../data";

export default function EventCard({ event }: { event: Event }) {
  const isFull = event.booked >= event.seats;

  return (
    <article className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 shadow transition hover:shadow-xl">
      <div className="mb-4 flex items-start justify-between gap-3">
        <CategoryBadge category={event.category} />
        <span className="text-sm font-semibold text-slate-500">{event.date}</span>
      </div>
      <h3 className="text-xl font-bold text-slate-900">{event.title}</h3>
      <p className="mt-2 flex-1 text-sm text-slate-500">{event.venue}</p>
      <div className="mt-6">
        <SeatsBar booked={event.booked} seats={event.seats} />
      </div>
      {isFull ? (
        <button
          type="button"
          disabled
          className="mt-5 w-full cursor-not-allowed rounded-lg bg-gray-300 px-4 py-2.5 text-sm font-semibold text-gray-600 disabled:cursor-not-allowed"
        >
          Sold out
        </button>
      ) : (
        <Link
          href="/techfest/register"
          className="mt-5 block w-full rounded-lg bg-blue-600 px-4 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Book
        </Link>
      )}
    </article>
  );
}
