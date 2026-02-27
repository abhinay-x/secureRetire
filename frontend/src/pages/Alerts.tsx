import React from "react";
import { motion } from "framer-motion";
import Sidebar from "@/components/layout/Sidebar";
import TopNav from "@/components/layout/TopNav";
import { Bell, ShieldAlert, TrendingUp, Compass, CheckCircle2, AlertTriangle, AlertCircle, XCircle } from "lucide-react";

export default function Alerts() {
  const notifications = [
    { 
      id: 1, 
      type: "SECURITY", 
      title: "New Device Login Detected", 
      msg: "A login from 'Chrome on MacOS' was detected at 02:24PM. Location: Bangalore, IN.",
      time: "2h ago",
      icon: ShieldAlert,
      color: "text-rose-600",
      bg: "bg-rose-50",
      border: "border-rose-100",
      priority: "CRITICAL"
    },
    { 
      id: 2, 
      type: "FINANCIAL", 
      title: "Spending Growth Alert", 
      msg: "Your monthly spending has grown by 14%, increasing your retirement sustainability risk.",
      time: "5h ago",
      icon: AlertTriangle,
      color: "text-amber-600",
      bg: "bg-amber-50",
      border: "border-amber-100",
      priority: "WARNING"
    },
    { 
      id: 3, 
      type: "PLANNING", 
      title: "Sustainability Improved", 
      msg: "Goal realized! Your latest SIP increase has improved your corpus projection by ₹15 Lakhs.",
      time: "12h ago",
      icon: TrendingUp,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
      border: "border-emerald-100",
      priority: "POSITIVE"
    },
    { 
      id: 4, 
      type: "SECURITY", 
      title: "Password Entropy Update", 
      msg: "Your access key is 180 days old. We recommend rotating it to maintain high-level security.",
      time: "1d ago",
      icon: ShieldAlert,
      color: "text-indigo-600",
      bg: "bg-indigo-50",
      border: "border-indigo-100",
      priority: "SUGGESTION"
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar />
      <div className="flex-1 flex flex-col ml-[260px]">
        <TopNav />
        <main className="flex-1 p-8 overflow-y-auto space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between"
          >
            <div>
              <h1 className="text-3xl font-black text-slate-900 font-heading">Alerts & Notifications</h1>
              <p className="text-slate-500 font-medium">Real-time pulses on security, finance, and tactical planning.</p>
            </div>
            <div className="flex items-center gap-2">
               <button className="px-6 py-2 rounded-xl bg-white border border-slate-200 font-bold text-xs text-slate-500 hover:text-slate-900 transition-all">Mark all as read</button>
               <button className="px-6 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-black transition-all">Notification Settings</button>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-8">
             <FilterCard label="ALL" count={12} active />
             <FilterCard label="SECURITY" count={3} />
             <FilterCard label="FINANCIAL" count={5} />
             <FilterCard label="PLANNING" count={4} />
          </div>

          <div className="space-y-4">
            {notifications.map((notif, i) => (
              <motion.div
                key={notif.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={cn("bg-white p-6 rounded-[2rem] border shadow-sm flex gap-6 group hover:scale-[1.01] transition-all", notif.border)}
              >
                <div className={cn("w-14 h-14 rounded-2xl shrink-0 flex items-center justify-center border transition-all", notif.bg, notif.color, notif.border)}>
                  <notif.icon className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                     <span className={cn("text-[10px] font-black uppercase tracking-widest", notif.color)}>{notif.type} • {notif.priority}</span>
                     <span className="text-xs font-bold text-slate-400">{notif.time}</span>
                  </div>
                  <h3 className="text-lg font-black text-slate-900">{notif.title}</h3>
                  <p className="text-sm font-medium text-slate-500 mt-2 leading-relaxed">
                    {notif.msg}
                  </p>
                  <div className="flex items-center gap-4 mt-4">
                     <button className={cn("px-4 py-1.5 rounded-lg text-xs font-black transition-all", notif.bg, notif.color)}>Take Action</button>
                     <button className="text-xs font-bold text-slate-400 hover:text-slate-600 transition-all">Dismiss</button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

function FilterCard({ label, count, active }: { label: string; count: number; active?: boolean }) {
   return (
      <div className={cn(
         "p-4 rounded-3xl border transition-all cursor-pointer flex items-center justify-between",
         active ? "bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-500/20" : "bg-white border-slate-200 text-slate-900 hover:border-blue-200"
      )}>
         <span className="text-xs font-black tracking-widest uppercase">{label}</span>
         <span className={cn("text-xs font-black px-2.5 py-1 rounded-full", active ? "bg-white/20" : "bg-slate-100")}>{count}</span>
      </div>
   );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ");
}
