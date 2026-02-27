/* ──────────────────────────────────────────────────────────────
   App.tsx – Root application component with routing
   ────────────────────────────────────────────────────────────── */

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuthStore } from "@/store/authStore";
import Login from "@/pages/Login";
import Quiz from "@/pages/Quiz";
import Dashboard from "@/pages/Dashboard";
import Simulation from "@/pages/Simulation";
import Fraud from "@/pages/Fraud";
import Audit from "@/pages/Audit";
import Landing from "@/pages/Landing";
import Register from "@/pages/Register";
import CyberSecurity from "@/pages/CyberSecurity";
import Settings from "@/pages/Settings";
import Report from "@/pages/Report";
import Guidance from "@/pages/Guidance";
import Alerts from "@/pages/Alerts";




function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, hasCompletedQuiz } = useAuthStore();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!hasCompletedQuiz) {
    return <Navigate to="/quiz" replace />;
  }

  return <>{children}</>;
}

function QuizRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, hasCompletedQuiz } = useAuthStore();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (hasCompletedQuiz) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
}

export default function App() {
  const { isAuthenticated, hasCompletedQuiz } = useAuthStore();

  return (
    <BrowserRouter>
      <Routes>
        {/* Public landing route */}
        <Route path="/" element={<Landing />} />

        {/* Auth routes */}
        <Route
          path="/login"
          element={
            isAuthenticated ? (
              <Navigate to={hasCompletedQuiz ? "/dashboard" : "/quiz"} replace />
            ) : (
              <Login />
            )
          }
        />
        <Route
          path="/register"
          element={
            isAuthenticated ? (
              <Navigate to={hasCompletedQuiz ? "/dashboard" : "/quiz"} replace />
            ) : (
              <Register />
            )
          }
        />

        {/* Quiz route - must complete before accessing dashboard */}
        <Route
          path="/quiz"
          element={
            <QuizRoute>
              <Quiz />
            </QuizRoute>
          }
        />

        {/* Protected routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/simulation"
          element={
            <ProtectedRoute>
              <Simulation />
            </ProtectedRoute>
          }
        />
        <Route
          path="/fraud"
          element={
            <ProtectedRoute>
              <Fraud />
            </ProtectedRoute>
          }
        />
        <Route
          path="/security"
          element={
            <ProtectedRoute>
              <CyberSecurity />
            </ProtectedRoute>
          }
        />
        <Route
          path="/audit"
          element={
            <ProtectedRoute>
              <Audit />
            </ProtectedRoute>
          }
        />
        <Route
          path="/report"
          element={
            <ProtectedRoute>
              <Report />
            </ProtectedRoute>
          }
        />
        <Route
          path="/guidance"
          element={
            <ProtectedRoute>
              <Guidance />
            </ProtectedRoute>
          }
        />
        <Route
          path="/alerts"
          element={
            <ProtectedRoute>
              <Alerts />
            </ProtectedRoute>
          }
        />
        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <Settings />
            </ProtectedRoute>
          }
        />

        {/* Default redirect */}
        <Route
          path="*"
          element={
            <Navigate
              to={isAuthenticated ? (hasCompletedQuiz ? "/dashboard" : "/quiz") : "/"}
              replace
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
