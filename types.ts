
export enum UserRole {
  ADMIN = 'Admin',
  SUBJECT_TEACHER = 'Subject Teacher',
  CLASS_TEACHER = 'Class Teacher',
  HEAD_OF_SCHOOL = 'Head of School',
  PARENT = 'Parent',
  STUDENT = 'Student'
}

export interface User {
  id: string;
  name: string;
  username: string;
  role: UserRole;
  // For teachers
  classId?: string;
  subjectIds?: string[];
  // For parents
  childIds?: string[];
}

export interface Student {
  id: string;
  name:string;
  classId: string;
  parentId: string;
}

export interface Subject {
  id: string;
  name: string;
}

export interface Class {
  id: string;
  name: string;
  classTeacherId: string;
}

export interface Result {
  id: string;
  studentId: string;
  subjectId: string;
  ca1Score: number | null;
  ca2Score: number | null;
  examScore: number | null;
}

export interface Comment {
  studentId: string;
  classTeacherComment: string;
  headOfSchoolComment: string;
}

export interface AttendanceRecord {
  studentId: string;
  presentDays: number;
  totalDays: number;
}