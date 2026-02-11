from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app import data
from app.schemas import AppSettings, DashboardData, Student, StudentCreate

app = FastAPI(title="Result Management System API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/health")
def health_check() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/api/dashboard", response_model=DashboardData)
def get_dashboard() -> DashboardData:
    return DashboardData(
        totalStudents=len(data.students),
        totalClasses=len(data.classes),
        totalCourses=len(data.courses),
        pendingResults=max(len(data.students) - len(data.results), 0),
    )


@app.get("/api/students", response_model=list[Student])
def get_students() -> list[Student]:
    return data.students


@app.post("/api/students", response_model=Student)
def add_student(payload: StudentCreate) -> Student:
    new_student = Student(id=len(data.students) + 1, **payload.model_dump())
    data.students.append(new_student)
    return new_student


@app.get("/api/classes")
def get_classes():
    return data.classes


@app.get("/api/courses")
def get_courses():
    return data.courses


@app.get("/api/results")
def get_results():
    return data.results


@app.get("/api/settings", response_model=AppSettings)
def get_settings() -> AppSettings:
    return data.settings


@app.put("/api/settings", response_model=AppSettings)
def update_settings(payload: AppSettings) -> AppSettings:
    data.settings = payload
    return data.settings


@app.post("/api/registration", response_model=Student)
def register_student(payload: StudentCreate) -> Student:
    new_student = Student(id=len(data.students) + 1, **payload.model_dump())
    data.students.append(new_student)
    return new_student
