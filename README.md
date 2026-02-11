# Result Management System

Simple full-stack result management system using:
- Frontend: React + TypeScript + Vite + Tailwind + React Router
- Backend: FastAPI (Python)

## Features
- Dashboard
- Students
- Classes
- Courses
- Results
- Settings
- Registration

## Project Structure
- `src/` frontend code
- `backend/app/` FastAPI app

## Frontend Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Create env file:
   ```bash
   copy .env.example .env
   ```
3. Start frontend:
   ```bash
   npm run dev
   ```

## Backend Setup
1. Move into backend:
   ```bash
   cd backend
   ```
2. Create virtual environment (optional but recommended):
   ```bash
   python -m venv .venv
   .venv\Scripts\activate
   ```
3. Install Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Run API server:
   ```bash
   uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
   ```

## API Base URL
Frontend uses `VITE_API_URL` and defaults to:
- `http://127.0.0.1:8000/api`

## Main Endpoints
- `GET /api/dashboard`
- `GET /api/students`
- `POST /api/students`
- `GET /api/classes`
- `GET /api/courses`
- `GET /api/results`
- `GET /api/settings`
- `PUT /api/settings`
- `POST /api/registration`
