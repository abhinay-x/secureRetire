/* ──────────────────────────────────────────────────────────────
   components/layout/TopNavbar.tsx – Top bar with search & actions
   ────────────────────────────────────────────────────────────── */

import { motion } from "framer-motion";
import { Bell, Search, Sparkles } from "lucide-react";
import { useAuthStore } from "@/store/authStore";

export default function TopNavbar() {
  const user = useAuthStore((s) => s.user);

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 }}
      className="h-[60px] flex items-center justify-between px-6 border-b border-white/10 bg-navy-900/70 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.35)]"
    >
      {/* ── Left: Title ──────────────────────────────────────── */}
      <div className="flex items-center gap-3">
        <h1 className="text-base font-semibold text-white/90">
          Financial Overview
        </h1>
        <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-teal-500/10 border border-teal-500/20 text-[10px] text-teal-400 font-medium">
          <Sparkles className="w-3 h-3" />
          AI Enhanced
        </span>
      </div>

      {/* ── Right: Actions ───────────────────────────────────── */}
      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/30" />
          <input
            type="text"
            placeholder="Search…"
            className="w-64 pl-9 pr-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-white/80 placeholder:text-white/30 focus:outline-none focus:border-teal-400/40 focus:ring-2 focus:ring-teal-500/20 focus:bg-white/10 transition-all"
          />
        </div>

        {/* Notifications */}
        <button className="relative p-2 rounded-lg hover:bg-white/10 transition-colors border border-transparent hover:border-white/10">
          <Bell className="w-4 h-4 text-white/40" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-teal-400 rounded-full" />
        </button>

        {/* Avatar */}
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white cursor-pointer bg-gradient-to-br from-accent-teal via-accent-blue to-accent-purple shadow-md shadow-accent-blue/30 hover:ring-2 hover:ring-teal-500/30 transition-all"
        >
          {user?.email?.charAt(0).toUpperCase() ?? "U"}
        </div>
      </div>
    </motion.header>
  );
}
