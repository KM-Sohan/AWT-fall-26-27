import Link from "next/link";
import type { ReactNode } from "react";

export default function TechFestLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="bg-slate-900 text-white">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/techfest" className="text-xl font-bold tracking-wide">
            AIUB <span className="text-sky-400">TECH FEST 2026</span>
          </Link>
          <div className="flex items-center gap-6 text-sm font-medium">
            <Link href="/techfest" className="transition hover:text-sky-300">Home</Link>
            <Link href="/techfest/events" className="transition hover:text-sky-300">Events</Link>
            <Link href="/techfest/register" className="transition hover:text-sky-300">Register</Link>
          </div>
        </nav>
      </header>
      {children}
      <footer className="mt-16 border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-6 text-sm text-slate-500">
          AIUB Tech Fest 2026 · Create, learn and build together.
        </div>
      </footer>
    </div>
  );
}
