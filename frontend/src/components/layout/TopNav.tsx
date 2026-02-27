/* ──────────────────────────────────────────────────────────────
   components/layout/TopNav.tsx – Clean Top Navigation
   ────────────────────────────────────────────────────────────── */

import { useAuthStore } from "@/store/authStore";
import { useAuth } from "@/hooks/useAuth";
import { Bell, Search, Settings, ShieldCheck, User } from "lucide-react";

export default function TopNav() {
  const { user } = useAuthStore();
  const { logout } = useAuth();

  return (
    <header className="h-20 bg-white/70 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-40">
      {/* Search */}
      <div className="hidden md:flex items-center flex-1 max-w-md">
        <div className="relative w-full group">
           <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
           <input 
             type="text" 
             placeholder="Search simulations or records..." 
             className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-11 pr-4 text-sm focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500/40 transition-all font-medium"
           />
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1">
           <button className="p-2.5 rounded-xl hover:bg-slate-50 transition-all text-slate-500 hover:text-slate-900 relative">
             <Bell className="w-5 h-5" />
             <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white" />
           </button>
           <button className="p-2.5 rounded-xl hover:bg-slate-50 transition-all text-slate-500 hover:text-slate-900">
             <Settings className="w-5 h-5" />
           </button>
        </div>

        <div className="h-6 w-px bg-slate-200 mx-2" />

        <div className="flex items-center gap-4 group relative">
          <div className="text-right hidden sm:block">
            <p className="font-bold text-sm text-slate-900 leading-none">{user?.name || "User"}</p>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1 inline-block">Pro Account</span>
          </div>
          
          <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/20 cursor-pointer group-hover:scale-105 transition-all">
             {user?.name?.charAt(0) || <User className="w-5 h-5" />}
          </div>

          <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-2xl shadow-2xl border border-slate-100 p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
             <div className="p-3 border-b border-slate-50">
                <p className="text-xs font-bold text-slate-900 truncate">{user?.email}</p>
             </div>
             <button 
               onClick={logout}
               className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-all"
             >
               Sign Out
             </button>
          </div>
        </div>
      </div>
    </header>
  );
}
