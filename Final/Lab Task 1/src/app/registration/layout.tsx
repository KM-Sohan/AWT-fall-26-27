import Link from "next/link";
import type { ReactNode } from "react";

export default function RegistrationLayout({ children }: { children: ReactNode }) {
  return (
    <div>
      <header>
        <h2>AIUB Course Registration</h2>
        <nav>
          <Link href="/registration">Home</Link>
          <Link href="/registration/courses">Courses</Link>
          <Link href="/registration/courses/CSC-2106">Course detail</Link>
          <Link href="/registration/register">Register</Link>
        </nav>
      </header>
      {children}
      <footer>AIUB Student Course Registration</footer>
    </div>
  );
}
