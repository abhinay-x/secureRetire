/* ──────────────────────────────────────────────────────────────
   components/layout/Sidebar.tsx – Fixed left sidebar navigation
   ────────────────────────────────────────────────────────────── */

import { NavLink, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Shield,
  Activity,
  Settings,
  LogOut,
  TrendingUp,
  ChevronRight,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";

const navItems = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    path: "/dashboard",
  },
  {
    label: "Advanced",
    icon: TrendingUp,
    path: "/dashboard/advanced",
  },
  {
    label: "Security",
    icon: Shield,
    path: "/dashboard",
    disabled: true,
  },
  {
    label: "Activity",
    icon: Activity,
    path: "/dashboard",
    disabled: true,
  },
  {
    label: "Settings",
    icon: Settings,
    path: "/dashboard",
    disabled: true,
  },
];

export default function Sidebar() {
  const { logout, user } = useAuth();
  const location = useLocation();

  return (
    <motion.aside
      initial={{ x: -220, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="fixed left-0 top-0 bottom-0 w-[220px] z-50 flex flex-col"
      style={{
        background: "rgba(15, 23, 42, 0.95)",
        borderRight: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      {/* ── Logo ────────────────────────────────────────────── */}
      <div className="h-[60px] flex items-center px-5 gap-3">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center"
          style={{
            background: "linear-gradient(135deg, #14b8a6, #3b82f6)",
          }}
        >
          <Shield className="w-4 h-4 text-white" />
        </div>
        <span className="text-base font-bold tracking-tight text-white">
          Secure<span className="gradient-text">Retire</span>
        </span>
      </div>

      {/* ── Nav ──────────────────────────────────────────────── */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const isActive =
            !item.disabled && location.pathname === item.path;
          const Icon = item.icon;

          if (item.disabled) {
            return (
              <div
                key={item.label}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-white/20 cursor-not-allowed select-none"
              >
                <Icon className="w-[18px] h-[18px]" />
                <span>{item.label}</span>
              </div>
            );
          }

          return (
            <NavLink
              key={item.label}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group relative",
                isActive
                  ? "text-white bg-white/8"
                  : "text-white/50 hover:text-white/80 hover:bg-white/4"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full"
                  style={{
                    background: "linear-gradient(180deg, #14b8a6, #3b82f6)",
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 30,
                  }}
                />
              )}
              <Icon className="w-[18px] h-[18px]" />
              <span>{item.label}</span>
              {isActive && (
                <ChevronRight className="w-3.5 h-3.5 ml-auto opacity-50" />
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* ── User & Logout ────────────────────────────────────── */}
      <div className="px-3 py-4 border-t border-white/6">
        <div className="flex items-center gap-3 px-3 py-2 mb-2">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
            style={{
              background: "linear-gradient(135deg, #8b5cf6, #3b82f6)",
            }}
          >
            {user?.email?.charAt(0).toUpperCase() ?? "U"}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-white/80 truncate">
              {user?.email ?? "User"}
            </p>
            <p className="text-[10px] text-white/30 capitalize">
              {user?.role ?? "user"}
            </p>
          </div>
        </div>
        <button
          onClick={logout}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl w-full text-sm text-white/40 hover:text-red-400 hover:bg-red-500/8 transition-all duration-200"
        >
          <LogOut className="w-[18px] h-[18px]" />
          <span>Sign Out</span>
        </button>
      </div>
    </motion.aside>
  );
}
