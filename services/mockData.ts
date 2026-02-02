
import { User, UserRole, Student, Subject, Class, Result, Comment, AttendanceRecord } from '../types';

export const MOCK_USERS: User[] = [
  { id: 'admin1', name: 'Dr. Evelyn Reed', username: 'admin', role: UserRole.ADMIN },
  { id: 'teacher1', name: 'Mr. David Chen', username: 'dchen', role: UserRole.SUBJECT_TEACHER, subjectIds: ['subj1', 'subj2'] },
  { id: 'teacher2', name: 'Ms. Maria Garcia', username: 'mgarcia', role: UserRole.CLASS_TEACHER, classId: 'class1', subjectIds: ['subj3'] },
  { id: 'teacher3', name: 'Mr. Ben Carter', username: 'bcarter', role: UserRole.CLASS_TEACHER, classId: 'class2', subjectIds: ['subj1', 'subj4'] },
  { id: 'hos1', name: 'Mrs. Helen Magnus', username: 'hos', role: UserRole.HEAD_OF_SCHOOL },
  { id: 'parent1', name: 'Mr. & Mrs. Smith', username: 'parent1', role: UserRole.PARENT, childIds: ['stud1', 'stud3'] },
  { id: 'parent2', name: 'Ms. Jones', username: 'parent2', role: UserRole.PARENT, childIds: ['stud2'] },
];

export const MOCK_STUDENTS: Student[] = [
  { id: 'stud1', name: 'Alice Smith', classId: 'class1', parentId: 'parent1' },
  { id: 'stud2', name: 'Bob Jones', classId: 'class1', parentId: 'parent2' },
  { id: 'stud3', name: 'Charlie Smith', classId: 'class2', parentId: 'parent1' },
  { id: 'stud4', name: 'Diana Prince', classId: 'class2', parentId: 'parent3' },
];

export const MOCK_CLASSES: Class[] = [
  { id: 'class1', name: 'Grade 10A', classTeacherId: 'teacher2' },
  { id: 'class2', name: 'Grade 10B', classTeacherId: 'teacher3' },
];

export const MOCK_SUBJECTS: Subject[] = [
  { id: 'subj1', name: 'Mathematics' },
  { id: 'subj2', name: 'Physics' },
  { id: 'subj3', name: 'English' },
  { id: 'subj4', name: 'History' },
];

export const MOCK_RESULTS: Result[] = [
  { id: 'res1', studentId: 'stud1', subjectId: 'subj1', ca1Score: 18, ca2Score: 17, examScore: 50 },
  { id: 'res2', studentId: 'stud1', subjectId: 'subj2', ca1Score: 15, ca2Score: 15, examScore: 45 },
  { id: 'res3', studentId: 'stud1', subjectId: 'subj3', ca1Score: 20, ca2Score: 20, examScore: 55 },
  { id: 'res4', studentId: 'stud2', subjectId: 'subj1', ca1Score: 12, ca2Score: 13, examScore: 30 },
  { id: 'res5', studentId: 'stud2', subjectId: 'subj3', ca1Score: 16, ca2Score: 17, examScore: 48 },
  { id: 'res6', studentId: 'stud3', subjectId: 'subj1', ca1Score: 18, ca2Score: 20, examScore: 58 },
  { id: 'res7', studentId: 'stud3', subjectId: 'subj4', ca1Score: 15, ca2Score: 17, examScore: 51 },
];

export const MOCK_COMMENTS: Comment[] = [
    { studentId: 'stud1', classTeacherComment: 'Alice is a diligent student who shows great potential. Keep up the great work!', headOfSchoolComment: 'A pleasure to have in school. Excellent conduct.' },
    { studentId: 'stud2', classTeacherComment: 'Bob has shown improvement this term but needs to focus more during lessons.', headOfSchoolComment: '' },
    { studentId: 'stud3', classTeacherComment: 'Charlie is very creative and excels in arts. Needs to be more consistent with homework.', headOfSchoolComment: 'A very promising young lad.' },
];

export const MOCK_ATTENDANCE: AttendanceRecord[] = [
  { studentId: 'stud1', presentDays: 145, totalDays: 150 },
  { studentId: 'stud2', presentDays: 138, totalDays: 150 },
  { studentId: 'stud3', presentDays: 148, totalDays: 150 },
  { studentId: 'stud4', presentDays: 140, totalDays: 150 },
];