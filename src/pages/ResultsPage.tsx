import { useEffect, useState } from "react";
import PageSection from "../components/PageSection";
import { api } from "../lib/api";
import { ResultRecord } from "../types";

export default function ResultsPage() {
  const [results, setResults] = useState<ResultRecord[]>([]);

  useEffect(() => {
    api.getResults().then(setResults);
  }, []);

  return (
    <PageSection title="Results">
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="border-b text-left text-slate-500">
              <th className="pb-2">Student</th>
              <th className="pb-2">Course</th>
              <th className="pb-2">Score</th>
              <th className="pb-2">Grade</th>
              <th className="pb-2">Term</th>
            </tr>
          </thead>
          <tbody>
            {results.map((result) => (
              <tr key={result.id} className="border-b border-slate-100">
                <td className="py-2">{result.studentName}</td>
                <td className="py-2">{result.courseCode}</td>
                <td className="py-2">{result.score}</td>
                <td className="py-2">{result.grade}</td>
                <td className="py-2">{result.term}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageSection>
  );
}
