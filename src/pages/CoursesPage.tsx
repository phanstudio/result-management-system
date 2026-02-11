import { useEffect, useState } from "react";
import PageSection from "../components/PageSection";
import { api } from "../lib/api";
import { Course } from "../types";

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);

  useEffect(() => {
    api.getCourses().then(setCourses);
  }, []);

  return (
    <PageSection title="Courses">
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="border-b text-left text-slate-500">
              <th className="pb-2">Code</th>
              <th className="pb-2">Title</th>
              <th className="pb-2">Teacher</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((course) => (
              <tr key={course.id} className="border-b border-slate-100">
                <td className="py-2">{course.code}</td>
                <td className="py-2">{course.title}</td>
                <td className="py-2">{course.teacher}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageSection>
  );
}
