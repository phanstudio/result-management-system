from app.schemas import AppSettings, ClassRoom, Course, ResultRecord, Student

students: list[Student] = [
    Student(id=1, name="Ada Lovelace", registrationNumber="RMS-001", className="SS1"),
    Student(id=2, name="Alan Turing", registrationNumber="RMS-002", className="SS2"),
    Student(id=3, name="Grace Hopper", registrationNumber="RMS-003", className="SS3"),
]

classes: list[ClassRoom] = [
    ClassRoom(id=1, name="SS1", arm="A", studentCount=28),
    ClassRoom(id=2, name="SS2", arm="B", studentCount=24),
    ClassRoom(id=3, name="SS3", arm="A", studentCount=26),
]

courses: list[Course] = [
    Course(id=1, code="MTH101", title="Mathematics", teacher="Mrs. Nelson"),
    Course(id=2, code="ENG201", title="English", teacher="Mr. Peter"),
    Course(id=3, code="PHY301", title="Physics", teacher="Mrs. Khan"),
]

results: list[ResultRecord] = [
    ResultRecord(id=1, studentName="Ada Lovelace", courseCode="MTH101", score=84, grade="A", term="First"),
    ResultRecord(id=2, studentName="Alan Turing", courseCode="ENG201", score=73, grade="B", term="First"),
    ResultRecord(id=3, studentName="Grace Hopper", courseCode="PHY301", score=68, grade="B", term="First"),
]

settings = AppSettings(
    schoolName="Sunrise High School",
    currentSession="2025/2026",
    currentTerm="First Term",
)
