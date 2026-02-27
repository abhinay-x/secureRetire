/* ──────────────────────────────────────────────────────────────
   components/layout/Sidebar.tsx – Clean Professional Sidebar
   ────────────────────────────────────────────────────────────── */

import { NavLink, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Command,
  FlaskConical,
  Shield,
  FileText,
  Settings,
  LogOut,
  ChevronRight,
  ShieldCheck,
  LayoutDashboard,
  Activity,
  Bell,
  LineChart,
  Compass,
  User
} from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Overview", icon: LayoutDashboard, path: "/dashboard" },
  { label: "Simulation Lab", icon: FlaskConical, path: "/simulation" },
  { label: "Security Center", icon: ShieldCheck, path: "/security" },
  { label: "Risk Report", icon: LineChart, path: "/report" },
  { label: "Investments", icon: Compass, path: "/guidance" },
  { label: "Fraud Monitor", icon: Shield, path: "/fraud" },
  { label: "Audit Trail", icon: FileText, path: "/audit" },
  { label: "Alerts", icon: Bell, path: "/alerts" },
  { label: "Settings", icon: User, path: "/settings" },
];

export default function Sidebar() {
  const { user } = useAuthStore();
  const { logout } = useAuth();
  const location = useLocation();

  return (
    <motion.aside
      initial={{ x: -240, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="fixed left-0 top-0 bottom-0 w-[260px] z-50 flex flex-col bg-white border-r border-slate-200 shadow-sm"
    >
      {/* Logo */}
      <div className="p-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/20">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <span className="font-black text-xl tracking-tight text-slate-900">
            Secure<span className="text-blue-600">Retire</span>
          </span>
        </div>
      </div>

      {/* User Profile */}
      <div className="mx-4 mb-8 p-4 rounded-2xl bg-slate-50 border border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center shadow-sm">
            <span className="font-bold text-sm text-blue-600">
              {user?.name?.charAt(0) || user?.email?.charAt(0).toUpperCase() || "U"}
            </span>
          </div>
          <div className="overflow-hidden">
            <p className="font-bold text-xs text-slate-900 truncate">{user?.name || "Commander"}</p>
            <div className="flex items-center gap-1.5 mt-0.5">
               <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
               <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Verified</span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path || location.pathname.startsWith(item.path + "/");
          const Icon = item.icon;

          return (
            <NavLink
              key={item.label}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-[13px] transition-all duration-200 group relative",
                isActive
                  ? "bg-blue-50 text-blue-600 border border-blue-100 shadow-sm"
                  : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
              )}
            >
              <Icon className={cn("w-5 h-5", isActive ? "text-blue-600" : "text-slate-400 group-hover:text-slate-600")} />
              <span>{item.label}</span>
              {isActive && (
                <motion.div 
                  layoutId="sidebar-active"
                  className="absolute right-3 w-1.5 h-1.5 rounded-full bg-blue-600"
                />
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-6 border-t border-slate-100">
        <button
          onClick={logout}
          className="flex items-center gap-3 px-4 py-3 rounded-xl w-full font-bold text-[13px] text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-all duration-200"
        >
          <LogOut className="w-5 h-5" />
          <span>Sign Out</span>
        </button>
      </div>
    </motion.aside>
  );
}
