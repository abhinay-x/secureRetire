import React from "react";
import { motion } from "framer-motion";
import Sidebar from "@/components/layout/Sidebar";
import TopNav from "@/components/layout/TopNav";
import { Compass, TrendingUp, ShieldAlert, Zap, ArrowUpRight, CheckCircle2, AlertTriangle, ShieldCheck } from "lucide-react";

export default function Guidance() {
  const investments = [
    { name: "Global Tech Index", type: "Equity", risk: "MEDIUM", stability: "GROWTH", fraud: "LOW", yield: "+18.2%", color: "text-blue-600", bg: "bg-blue-50" },
    { name: "Secure Silver Bonds", type: "Debt", risk: "LOW", stability: "STABLE", fraud: "LOW", yield: "+6.5%", color: "text-emerald-600", bg: "bg-emerald-50" },
    { name: "Digital Assets Alpha", type: "Crypto", risk: "HIGH", stability: "VOLATILE", fraud: "HIGH", yield: "+124.0%", color: "text-indigo-600", bg: "bg-indigo-50" },
    { name: "Real Estate REITs", type: "Assets", risk: "LOW", stability: "STABLE", fraud: "LOW", yield: "+9.2%", color: "text-amber-600", bg: "bg-amber-50" },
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
          >
            <h1 className="text-3xl font-black text-slate-900 font-heading">Investment Guidance</h1>
            <p className="text-slate-500 font-medium">Smart allocations with built-in fraud exposure guardrails.</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Guidance List */}
            <div className="lg:col-span-2 space-y-6">
              {investments.map((inv, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm flex items-center justify-between group hover:border-blue-200 transition-all"
                >
                  <div className="flex items-center gap-6">
                    <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center border border-slate-100 transition-transform group-hover:scale-110", inv.bg, inv.color)}>
                      <TrendingUp className="w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-slate-900">{inv.name}</h3>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{inv.type}</span>
                        <div className="w-1 h-1 rounded-full bg-slate-300" />
                        <span className={cn("text-[10px] font-black uppercase tracking-widest", inv.risk === 'HIGH' ? 'text-rose-600' : inv.risk === 'MEDIUM' ? 'text-amber-600' : 'text-emerald-600')}>
                          {inv.risk} RISK
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-8">
                    <div className="text-right">
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Fraud exposure</p>
                       <div className="flex items-center gap-2 justify-end">
                          {inv.fraud === 'LOW' ? <ShieldCheck className="w-4 h-4 text-emerald-500" /> : <ShieldAlert className="w-4 h-4 text-rose-500" />}
                          <span className={cn("text-xs font-bold uppercase", inv.fraud === 'LOW' ? 'text-emerald-600' : 'text-rose-600')}>{inv.fraud}</span>
                       </div>
                    </div>
                    <div className="text-right w-20">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Trend</p>
                      <p className="text-lg font-black text-slate-900">{inv.yield}</p>
                    </div>
                    <button className="p-3 rounded-xl bg-slate-50 hover:bg-blue-600 hover:text-white transition-all">
                      <ArrowUpRight className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Sidebar Insights */}
            <div className="space-y-8">
              <section className="bg-slate-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 blur-[60px] rounded-full" />
                <h3 className="text-sm font-black uppercase tracking-widest text-indigo-400 mb-6 flex items-center gap-2">
                  <Zap className="w-4 h-4" />
                  Alpha Optimizer
                </h3>
                <p className="text-xs font-medium leading-relaxed mb-6 opacity-70">
                  Our neural engine suggests shifting 12% of your "Digital Assets" to "Secure Silver Bonds" to reduce fraud vulnerability while maintaining 94% yield efficiency.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10">
                    <span className="text-xs font-bold">Risk Reduction</span>
                    <span className="text-xs font-black text-emerald-400">-22%</span>
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10">
                    <span className="text-xs font-bold">Yield Impact</span>
                    <span className="text-xs font-black text-rose-400">-0.4%</span>
                  </div>
                </div>
                <button className="w-full mt-8 py-4 bg-indigo-600 hover:bg-indigo-500 rounded-xl font-black text-xs transition-all">
                  Execute Transition Protocol
                </button>
              </section>

              <section className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm p-8">
                <h3 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-blue-600" />
                  Investment Safety Checklist
                </h3>
                <div className="space-y-5">
                   <div className="flex items-center gap-3">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      <span className="text-xs font-bold text-slate-600">SEBI Registered Nodes</span>
                   </div>
                   <div className="flex items-center gap-3">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      <span className="text-xs font-bold text-slate-600">Encrypted Capital Flow</span>
                   </div>
                   <div className="flex items-center gap-3">
                      <AlertTriangle className="w-4 h-4 text-amber-500" />
                      <span className="text-xs font-bold text-slate-600">Liquidity Vulnerability Check</span>
                   </div>
                </div>
              </section>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ");
}
