import { useEffect, useState } from "react";
import SummaryCard from "../components/SummaryCard";
import { api } from "../lib/api";
import { DashboardData } from "../types";

const initialData: DashboardData = {
  totalStudents: 0,
  totalClasses: 0,
  totalCourses: 0,
  pendingResults: 0
};

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData>(initialData);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getDashboard().then(setData).finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="card">Loading dashboard...</div>;
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Dashboard</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <SummaryCard label="Total Students" value={data.totalStudents} />
        <SummaryCard label="Total Classes" value={data.totalClasses} />
        <SummaryCard label="Total Courses" value={data.totalCourses} />
        <SummaryCard label="Pending Results" value={data.pendingResults} />
      </div>
    </div>
  );
}
