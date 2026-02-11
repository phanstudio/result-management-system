import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom";
import AppShell from "./layout/AppShell";
import DashboardPage from "./pages/DashboardPage";
import StudentsPage from "./pages/StudentsPage";
import ClassesPage from "./pages/ClassesPage";
import CoursesPage from "./pages/CoursesPage";
import ResultsPage from "./pages/ResultsPage";
import SettingsPage from "./pages/SettingsPage";
import RegistrationPage from "./pages/RegistrationPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppShell />,
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: "dashboard", element: <DashboardPage /> },
      { path: "students", element: <StudentsPage /> },
      { path: "classes", element: <ClassesPage /> },
      { path: "courses", element: <CoursesPage /> },
      { path: "results", element: <ResultsPage /> },
      { path: "settings", element: <SettingsPage /> },
      { path: "registration", element: <RegistrationPage /> }
    ]
  }
]);

export default function App() {
  return <RouterProvider router={router} />;
}
