from pydantic import BaseModel


class DashboardData(BaseModel):
    totalStudents: int
    totalClasses: int
    totalCourses: int
    pendingResults: int


class Student(BaseModel):
    id: int
    name: str
    registrationNumber: str
    className: str


class StudentCreate(BaseModel):
    name: str
    registrationNumber: str
    className: str


class ClassRoom(BaseModel):
    id: int
    name: str
    arm: str
    studentCount: int


class Course(BaseModel):
    id: int
    code: str
    title: str
    teacher: str


class ResultRecord(BaseModel):
    id: int
    studentName: str
    courseCode: str
    score: int
    grade: str
    term: str


class AppSettings(BaseModel):
    schoolName: str
    currentSession: str
    currentTerm: str
