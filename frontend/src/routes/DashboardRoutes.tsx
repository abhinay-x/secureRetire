/* ──────────────────────────────────────────────────────────────
   routes/DashboardRoutes.tsx – Protected dashboard routes
   ────────────────────────────────────────────────────────────── */

import { Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "@/components/layout/Sidebar";
import TopNavbar from "@/components/layout/TopNavbar";
import BeginnerDashboard from "@/pages/BeginnerDashboard";
import AdvancedDashboard from "@/pages/AdvancedDashboard";

export default function DashboardRoutes() {
  return (
    <div className="flex min-h-screen overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-navy-950">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content area */}
      <div className="flex-1 ml-[220px] flex flex-col min-h-screen overflow-hidden">
        <TopNavbar />

        <main className="flex-1 overflow-hidden">
          <Routes>
            <Route index element={<BeginnerDashboard />} />
            <Route path="advanced" element={<AdvancedDashboard />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
