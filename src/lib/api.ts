import { AppSettings, ClassRoom, Course, DashboardData, RegistrationPayload, ResultRecord, Student } from "../types";

const API_BASE = import.meta.env.VITE_API_URL ?? "http://127.0.0.1:8000/api";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Request failed with status ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export const api = {
  getDashboard: () => request<DashboardData>("/dashboard"),
  getStudents: () => request<Student[]>("/students"),
  addStudent: (payload: RegistrationPayload) => request<Student>("/students", { method: "POST", body: JSON.stringify(payload) }),
  getClasses: () => request<ClassRoom[]>("/classes"),
  getCourses: () => request<Course[]>("/courses"),
  getResults: () => request<ResultRecord[]>("/results"),
  getSettings: () => request<AppSettings>("/settings"),
  updateSettings: (payload: AppSettings) => request<AppSettings>("/settings", { method: "PUT", body: JSON.stringify(payload) }),
  registerStudent: (payload: RegistrationPayload) => request<Student>("/registration", { method: "POST", body: JSON.stringify(payload) })
};
