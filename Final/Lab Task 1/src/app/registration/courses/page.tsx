import Link from "next/link";
import { initialCourses, MAX_SEATS } from "../data";

function CourseCard({ course }: { course: (typeof initialCourses)[number] }) {
  return (
    <article>
      <p>{course.code}</p>
      <h2>{course.name}</h2>
      <p>Credits: {course.credits}</p>
      <p>Prerequisite: {course.prereq.length ? course.prereq.join(", ") : "None"}</p>
      <p>Seats: {course.enrolled}/{MAX_SEATS}</p>
      <p>{course.enrolled === MAX_SEATS ? "FULL" : `${MAX_SEATS - course.enrolled} seats left`}</p>
      <Link href={`/registration/courses/${course.code.replace(" ", "-")}`}>View course</Link>
      <hr />
    </article>
  );
}

export default function OfferedCoursesPage() {
  return (
    <main>
      <h1>Offered Courses</h1>
      <p>All courses offered this semester:</p>
      {initialCourses.map((course) => <CourseCard key={course.code} course={course} />)}
    </main>
  );
}
