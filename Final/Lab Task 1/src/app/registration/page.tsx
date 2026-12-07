import Link from "next/link";
import { MAX_CREDITS, MAX_SEATS, student } from "./data";

const rules = [
  "A course cannot be registered more than once.",
  "Complete every prerequisite before taking a course.",
  `A course must have an available seat (${MAX_SEATS} seats maximum).`,
  `Registered courses cannot exceed ${MAX_CREDITS} credits in total.`,
];

export default function RegistrationHomePage() {
  return (
    <main>
      <section>
        <p>Final Term - Lab Task 1</p>
        <h1>AIUB Course Registration</h1>
        <h2>Student Information</h2>
        <p>Name: {student.name}</p>
        <p>ID: {student.id}</p>
        <p>Completed courses:</p>
        <ul>{student.completed.map((code) => <li key={code}>{code}</li>)}</ul>
        <Link href="/registration/register">Start registration</Link>
      </section>
      <section>
        <h2>Registration Rules</h2>
        <ol>{rules.map((rule) => <li key={rule}>{rule}</li>)}</ol>
      </section>
    </main>
  );
}
