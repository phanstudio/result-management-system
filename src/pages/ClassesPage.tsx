import { useEffect, useState } from "react";
import PageSection from "../components/PageSection";
import { api } from "../lib/api";
import { ClassRoom } from "../types";

export default function ClassesPage() {
  const [classes, setClasses] = useState<ClassRoom[]>([]);

  useEffect(() => {
    api.getClasses().then(setClasses);
  }, []);

  return (
    <PageSection title="Classes">
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="border-b text-left text-slate-500">
              <th className="pb-2">Class</th>
              <th className="pb-2">Arm</th>
              <th className="pb-2">Students</th>
            </tr>
          </thead>
          <tbody>
            {classes.map((classRoom) => (
              <tr key={classRoom.id} className="border-b border-slate-100">
                <td className="py-2">{classRoom.name}</td>
                <td className="py-2">{classRoom.arm}</td>
                <td className="py-2">{classRoom.studentCount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageSection>
  );
}
