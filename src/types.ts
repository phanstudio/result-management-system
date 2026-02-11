export interface DashboardData {
  totalStudents: number;
  totalClasses: number;
  totalCourses: number;
  pendingResults: number;
}

export interface Student {
  id: number;
  name: string;
  registrationNumber: string;
  className: string;
}

export interface ClassRoom {
  id: number;
  name: string;
  arm: string;
  studentCount: number;
}

export interface Course {
  id: number;
  code: string;
  title: string;
  teacher: string;
}

export interface ResultRecord {
  id: number;
  studentName: string;
  courseCode: string;
  score: number;
  grade: string;
  term: string;
}

export interface AppSettings {
  schoolName: string;
  currentSession: string;
  currentTerm: string;
}

export interface RegistrationPayload {
  name: string;
  className: string;
  registrationNumber: string;
}
