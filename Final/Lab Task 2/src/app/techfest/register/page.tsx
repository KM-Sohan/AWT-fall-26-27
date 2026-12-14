"use client";

import { useState, type FormEvent } from "react";
import { events } from "../data";

type Registration = {
  name: string;
  email: string;
  studentId: string;
  eventId: string;
};

type FormErrors = Partial<Record<keyof Registration, string>>;

const defaultInputClass = "mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500";
const errorInputClass = "mt-2 w-full rounded-lg border border-red-500 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-red-500 focus:ring-2 focus:ring-blue-500";

export default function RegisterPage() {
  const [form, setForm] = useState<Registration>({ name: "", email: "", studentId: "", eventId: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [successMessage, setSuccessMessage] = useState("");

  function updateField(field: keyof Registration, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    if (!form.name.trim()) nextErrors.name = "Please enter your name.";
    if (!form.email.trim()) nextErrors.email = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = "Please enter a valid email address.";
    if (!form.studentId.trim()) nextErrors.studentId = "Please enter your student ID.";
    if (!form.eventId) nextErrors.eventId = "Please select an event.";

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSuccessMessage("");
      return;
    }

    const selectedEvent = events.find((item) => item.id === Number(form.eventId));
    setErrors({});
    setSuccessMessage(`You are registered for ${selectedEvent?.title}.`);
  }

  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <div className="mx-auto max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-lg sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-sky-700">AIUB Tech Fest 2026</p>
        <h1 className="mt-2 text-3xl font-extrabold text-slate-900">Event registration</h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">Fill in your details to reserve a place at an event.</p>

        {successMessage && (
          <div role="status" className="mt-6 rounded-lg border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-800">
            {successMessage}
          </div>
        )}

        <form className="mt-6 space-y-5" noValidate onSubmit={handleSubmit}>
          <div>
            <label htmlFor="name" className="text-sm font-semibold text-slate-700">Full name</label>
            <input id="name" name="name" type="text" value={form.name} onChange={(event) => updateField("name", event.target.value)} className={errors.name ? errorInputClass : defaultInputClass} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} />
            {errors.name && <p id="name-error" className="mt-1.5 text-sm text-red-600">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="email" className="text-sm font-semibold text-slate-700">Email address</label>
            <input id="email" name="email" type="email" value={form.email} onChange={(event) => updateField("email", event.target.value)} className={errors.email ? errorInputClass : defaultInputClass} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} />
            {errors.email && <p id="email-error" className="mt-1.5 text-sm text-red-600">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="studentId" className="text-sm font-semibold text-slate-700">Student ID</label>
            <input id="studentId" name="studentId" type="text" value={form.studentId} onChange={(event) => updateField("studentId", event.target.value)} className={errors.studentId ? errorInputClass : defaultInputClass} aria-invalid={Boolean(errors.studentId)} aria-describedby={errors.studentId ? "studentId-error" : undefined} />
            {errors.studentId && <p id="studentId-error" className="mt-1.5 text-sm text-red-600">{errors.studentId}</p>}
          </div>

          <div>
            <label htmlFor="eventId" className="text-sm font-semibold text-slate-700">Choose an event</label>
            <select id="eventId" name="eventId" value={form.eventId} onChange={(event) => updateField("eventId", event.target.value)} className={errors.eventId ? errorInputClass : defaultInputClass} aria-invalid={Boolean(errors.eventId)} aria-describedby={errors.eventId ? "eventId-error" : undefined}>
              <option value="">Select an event</option>
              {events.map((item) => <option key={item.id} value={item.id} disabled={item.booked >= item.seats}>{item.title}{item.booked >= item.seats ? " (Sold out)" : ""}</option>)}
            </select>
            {errors.eventId && <p id="eventId-error" className="mt-1.5 text-sm text-red-600">{errors.eventId}</p>}
          </div>

          <button type="submit" className="w-full rounded-lg bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
            Complete registration
          </button>
        </form>
      </div>
    </main>
  );
}
