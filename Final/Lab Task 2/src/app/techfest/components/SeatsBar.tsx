export default function SeatsBar({ booked, seats }: { booked: number; seats: number }) {
  const isFull = booked >= seats;
  const width = `${Math.min((booked / seats) * 100, 100)}%`;

  return (
    <div>
      <div className="mb-2 flex justify-between text-xs text-slate-500">
        <span>{isFull ? "Sold out" : `${seats - booked} seats left`}</span>
        <span>{booked}/{seats}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-200">
        <div
          className={isFull ? "h-full rounded-full bg-red-500" : "h-full rounded-full bg-sky-500"}
          style={{ width }}
        />
      </div>
    </div>
  );
}
