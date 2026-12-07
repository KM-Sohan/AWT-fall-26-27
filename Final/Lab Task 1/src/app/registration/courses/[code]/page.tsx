import Link from "next/link";
import { notFound } from "next/navigation";
import { initialCourses, MAX_SEATS, student } from "../../data";

export default async function CourseDetailPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const course = initialCourses.find((item) => item.code.replace(" ", "-") === code);
  if (!course) notFound();

  const missingPrerequisite = course.prereq.find((item) => !student.completed.includes(item));
  return (
    <main>
      <Link href="/registration/courses">Back to all courses</Link>
      <article>
        <p>{course.code}</p>
        <h1>{course.name}</h1>
        <p>Credits: {course.credits}</p>
        <p>Prerequisite: {course.prereq.length ? course.prereq.join(", ") : "None"}</p>
        <p>Seats: {course.enrolled}/{MAX_SEATS}</p>
        <p>{course.enrolled === MAX_SEATS ? "FULL" : `${MAX_SEATS - course.enrolled} seats left`}</p>
        <p>{missingPrerequisite ? `Not eligible: missing ${missingPrerequisite}` : "Eligible"}</p>
        <Link href="/registration/register">Go to registration</Link>
      </article>
    </main>
  );
}
