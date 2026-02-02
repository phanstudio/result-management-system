
import { MOCK_USERS, MOCK_STUDENTS, MOCK_CLASSES, MOCK_SUBJECTS, MOCK_RESULTS, MOCK_COMMENTS, MOCK_ATTENDANCE } from './mockData';
import { User, Student, Class, Subject, Result, Comment, AttendanceRecord } from '../types';

const simulateDelay = <T,>(data: T, delay = 500): Promise<T> =>
  new Promise(resolve => setTimeout(() => resolve(JSON.parse(JSON.stringify(data))), delay));

export const apiLogin = (username: string): Promise<User | undefined> => {
  const user = MOCK_USERS.find(u => u.username === username);
  return simulateDelay(user);
};

export const apiGetUsers = (): Promise<User[]> => {
  return simulateDelay(MOCK_USERS);
};

export const apiGetStudentsByClass = (classId: string): Promise<Student[]> => {
  const students = MOCK_STUDENTS.filter(s => s.classId === classId);
  return simulateDelay(students);
};

export const apiGetAllStudents = (): Promise<Student[]> => {
  return simulateDelay(MOCK_STUDENTS);
};

export const apiGetStudentsByIds = (studentIds: string[]): Promise<Student[]> => {
  const students = MOCK_STUDENTS.filter(s => studentIds.includes(s.id));
  return simulateDelay(students);
};

export const apiGetStudentById = (studentId: string): Promise<Student | undefined> => {
    return simulateDelay(MOCK_STUDENTS.find(s => s.id === studentId));
}

export const apiGetClasses = (): Promise<Class[]> => {
  return simulateDelay(MOCK_CLASSES);
};

export const apiGetSubjects = (): Promise<Subject[]> => {
  return simulateDelay(MOCK_SUBJECTS);
};

export const apiGetResultsByStudentAndSubject = (studentId: string, subjectId: string): Promise<Result | undefined> => {
  const result = MOCK_RESULTS.find(r => r.studentId === studentId && r.subjectId === subjectId);
  return simulateDelay(result);
};

export const apiGetResultsByStudent = (studentId: string): Promise<Result[]> => {
    const results = MOCK_RESULTS.filter(r => r.studentId === studentId);
    return simulateDelay(results);
}

export const apiGetCommentByStudent = (studentId: string): Promise<Comment | undefined> => {
    const comment = MOCK_COMMENTS.find(c => c.studentId === studentId);
    return simulateDelay(comment);
}

export const apiGetAttendanceByStudent = (studentId: string): Promise<AttendanceRecord | undefined> => {
    const attendance = MOCK_ATTENDANCE.find(a => a.studentId === studentId);
    return simulateDelay(attendance);
}

export const apiCreateUser = (userData: Omit<User, 'id'>): Promise<User> => {
    const newUser: User = {
        id: `user${MOCK_USERS.length + 1}`,
        ...userData,
    };
    MOCK_USERS.push(newUser);
    return simulateDelay(newUser);
};

export const apiUpdateUser = (userId: string, updatedData: Partial<User>): Promise<User> => {
    const userIndex = MOCK_USERS.findIndex(u => u.id === userId);
    if (userIndex === -1) {
        return Promise.reject(new Error('User not found'));
    }
    const updatedUser = { ...MOCK_USERS[userIndex], ...updatedData };
    MOCK_USERS[userIndex] = updatedUser;
    return simulateDelay(updatedUser);
};

export const apiUpdateResult = (studentId: string, subjectId: string, ca1Score: number | null, ca2Score: number | null, examScore: number | null): Promise<Result> => {
  let result = MOCK_RESULTS.find(r => r.studentId === studentId && r.subjectId === subjectId);
  if (result) {
    result.ca1Score = ca1Score;
    result.ca2Score = ca2Score;
    result.examScore = examScore;
  } else {
    result = { id: `res${MOCK_RESULTS.length + 1}`, studentId, subjectId, ca1Score, ca2Score, examScore };
    MOCK_RESULTS.push(result);
  }
  return simulateDelay(result);
};

export const apiUpdateComment = (studentId: string, classTeacherComment: string, headOfSchoolComment: string): Promise<Comment> => {
    let comment = MOCK_COMMENTS.find(c => c.studentId === studentId);
    if (comment) {
        comment.classTeacherComment = classTeacherComment;
        comment.headOfSchoolComment = headOfSchoolComment;
    } else {
        comment = { studentId, classTeacherComment, headOfSchoolComment };
        MOCK_COMMENTS.push(comment);
    }
    return simulateDelay(comment);
}