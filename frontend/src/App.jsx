import { useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LoginForm from "./components/LoginForm";
import Dashboard from "./pages/Dashboard";
import EmployeesPage from "./pages/EmployeesPage";
import ProjectDetail from "./pages/ProjectDetail";
import TaskOverview from "./pages/TaskOverview";
import Overview from "./pages/Overview";
import HelpPage from "./pages/HelpPage";
import ProtectedRoute from "./components/ProtectedRoute";
import { useLogin } from "./hooks/useLogin";
import { ROLES } from "./constants/roles";
import { useAppState } from "./state/useAppState";

function App() {
  const { fetchCurrentUser } = useLogin();
  const { state: { auth: { isAuthenticated, bootstrapped } } } = useAppState();

 
  useEffect(() => {
    fetchCurrentUser();
  }, [fetchCurrentUser]);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            bootstrapped && isAuthenticated ? (
              <Navigate to="/overview" replace />
            ) : (
              <LoginForm />
            )
          }
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/employees"
          element={
            <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
              <EmployeesPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/projects/:id"
          element={
            <ProtectedRoute>
              <ProjectDetail />
            </ProtectedRoute>
          }
        />

        <Route
          path="/projects/:id/milestones/:milestoneId/sprints/:sprintId/tasks/:taskId"
          element={
            <ProtectedRoute>
              <TaskOverview />
            </ProtectedRoute>
          }
        />

        <Route
          path="/overview"
          element={
            <ProtectedRoute>
              <Overview />
            </ProtectedRoute>
          }
        />

        <Route
          path="/help"
          element={
            <ProtectedRoute>
              <HelpPage />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
