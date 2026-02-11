import { useEffect, useState } from "react";
import PageSection from "../components/PageSection";
import { api } from "../lib/api";
import { Student } from "../types";

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);

  useEffect(() => {
    api.getStudents().then(setStudents);
  }, []);

  return (
    <PageSection title="Students">
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="border-b text-left text-slate-500">
              <th className="pb-2">Name</th>
              <th className="pb-2">Reg Number</th>
              <th className="pb-2">Class</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id} className="border-b border-slate-100">
                <td className="py-2">{student.name}</td>
                <td className="py-2">{student.registrationNumber}</td>
                <td className="py-2">{student.className}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageSection>
  );
}
