"use client";

import { useState } from "react";
import { initialCourses, MAX_CREDITS, MAX_SEATS, student } from "../data";
import type { Course } from "../data";

type Message = { text: string; type: "success" | "error" } | null;

function CourseRow({ course, onTake }: { course: Course; onTake: (code: string) => void }) {
  return (
    <article>
      <h3>{course.code}: {course.name}</h3>
      <p>Credits: {course.credits}</p>
      <p>Prerequisite: {course.prereq.length ? course.prereq.join(", ") : "None"}</p>
      <p>Seats: {course.enrolled}/{MAX_SEATS}</p>
      <p>{course.enrolled === MAX_SEATS ? "FULL" : `${MAX_SEATS - course.enrolled} seats left`}</p>
      <button onClick={() => onTake(course.code)}>Take</button>
      <hr />
    </article>
  );
}

function RegisteredList({ courses, onDrop }: { courses: Course[]; onDrop: (code: string) => void }) {
  const totalCredits = courses.reduce((sum, course) => sum + course.credits, 0);
  return (
    <aside>
      <h2>Registered Courses</h2>
      <p>Total credits: {totalCredits} / {MAX_CREDITS}</p>
      {courses.length === 0 ? <p>No courses registered yet.</p> : <ul>{courses.map((course) => <li key={course.code}>{course.code}: {course.name} ({course.credits} credits) <button onClick={() => onDrop(course.code)}>Drop</button></li>)}</ul>}
    </aside>
  );
}

export default function RegisterPage() {
  const [courses, setCourses] = useState<Course[]>(initialCourses.map((course) => ({ ...course })));
  const [registered, setRegistered] = useState<Course[]>([]);
  const [message, setMessage] = useState<Message>(null);
  const totalCredits = registered.reduce((sum, course) => sum + course.credits, 0);

  function takeCourse(code: string) {
    const course = courses.find((item) => item.code === code);
    if (!course) return;

    if (registered.some((item) => item.code === code)) {
      setMessage({ text: `You have already taken ${course.code}.`, type: "error" });
      return;
    }
    const missingPrerequisite = course.prereq.find((item) => !student.completed.includes(item));
    if (missingPrerequisite) {
      setMessage({ text: `Cannot take ${course.code}. Prerequisite not completed: ${missingPrerequisite}.`, type: "error" });
      return;
    }
    if (course.enrolled >= MAX_SEATS) {
      setMessage({ text: `${course.code} is FULL (${MAX_SEATS}/${MAX_SEATS}).`, type: "error" });
      return;
    }
    if (totalCredits + course.credits > MAX_CREDITS) {
      setMessage({ text: `Cannot take ${course.code}. Credit limit is ${MAX_CREDITS} (you have ${totalCredits} cr).`, type: "error" });
      return;
    }

    setRegistered((current) => [...current, course]);
    setCourses((current) => current.map((item) => item.code === code ? { ...item, enrolled: item.enrolled + 1 } : item));
    setMessage({ text: `${course.code} registered successfully.`, type: "success" });
  }

  function dropCourse(code: string) {
    const course = registered.find((item) => item.code === code);
    if (!course) return;
    setRegistered((current) => current.filter((item) => item.code !== code));
    setCourses((current) => current.map((item) => item.code === code ? { ...item, enrolled: item.enrolled - 1 } : item));
    setMessage({ text: `${course.code} dropped successfully.`, type: "success" });
  }

  return (
    <main>
      <h1>Register Courses</h1>
      <p>Student: {student.name} ({student.id})</p>
      <section>
        <h2>Available Courses</h2>
        {message && <p role="status"><strong>{message.type === "success" ? "Success: " : "Error: "}</strong>{message.text}</p>}
        {courses.map((course) => <CourseRow key={course.code} course={course} onTake={takeCourse} />)}
      </section>
        <RegisteredList courses={registered} onDrop={dropCourse} />
    </main>
  );
}
