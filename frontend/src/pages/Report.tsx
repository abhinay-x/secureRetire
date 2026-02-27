import React from "react";
import { motion } from "framer-motion";
import Sidebar from "@/components/layout/Sidebar";
import TopNav from "@/components/layout/TopNav";
import { FileDown, LineChart, Shield, Activity, TrendingUp, Download, CheckCircle2, AlertCircle } from "lucide-react";
import { useSimulationStore } from "@/store/simulationStore";

export default function Report() {
  const { riskScore, sustainabilityScore, fraudScore } = useSimulationStore();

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
              <h1 className="text-3xl font-black text-slate-900 font-heading">Risk Intelligence Report</h1>
              <p className="text-slate-500 font-medium">Comprehensive behavioral and financial protocol analysis.</p>
            </div>
            <button className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-black text-sm hover:shadow-lg hover:shadow-blue-500/20 transition-all">
              <Download className="w-4 h-4" />
              Download PDF Report
            </button>
          </motion.div>

          {/* Executive Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {[
              { label: "Financial Health", value: sustainabilityScore, suffix: "%", icon: Activity, color: "text-blue-600", bg: "bg-blue-50" },
              { label: "Risk Exposure", value: riskScore, suffix: "/100", icon: LineChart, color: "text-amber-600", bg: "bg-amber-50" },
              { label: "Cyber Hygiene", value: 100 - fraudScore, suffix: "/100", icon: Shield, color: "text-emerald-600", bg: "bg-emerald-50" },
              { label: "Growth Index", value: "+12.4", suffix: "%", icon: TrendingUp, color: "text-indigo-600", bg: "bg-indigo-50" },
            ].map((item, i) => (
              <div key={i} className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm">
                <div className={cn("w-10 h-10 rounded-xl mb-4 flex items-center justify-center", item.bg, item.color)}>
                  <item.icon className="w-5 h-5" />
                </div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.label}</p>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-2xl font-black text-slate-900">{item.value}</span>
                  <span className="text-xs font-bold text-slate-400 uppercase">{item.suffix}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Behavior Analysis */}
            <section className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm p-8">
              <h3 className="text-lg font-bold mb-8">Behavioral Pattern Recognition</h3>
              <div className="space-y-6">
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-700">Withdrawal Discipline</span>
                    <span className="text-xs font-black text-emerald-600">OPTIMAL</span>
                  </div>
                  <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 w-[85%]" />
                  </div>
                </div>
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-700">Security Awareness</span>
                    <span className="text-xs font-black text-amber-600">CAUTION</span>
                  </div>
                  <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-500 w-[62%]" />
                  </div>
                </div>
                <div className="p-5 rounded-2xl bg-slate-100/50 border border-slate-200/50 flex items-start gap-4">
                  <AlertCircle className="w-5 h-5 text-amber-500 shrink-0" />
                  <p className="text-xs text-slate-600 leading-relaxed font-medium">
                    Our AI models detected inconsistent login patterns from new device IDs. We recommend updating your security entropy score by enabling hardware-token MFA.
                  </p>
                </div>
              </div>
            </section>

            {/* Cyber Exposure */}
            <section className="bg-slate-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 blur-[80px] rounded-full" />
              <h3 className="text-lg font-bold mb-8">Cyber Exposure Analysis</h3>
              <div className="space-y-6">
                {[
                  { label: "Data Leak Check", status: "CLEAN", icon: CheckCircle2, color: "text-emerald-400" },
                  { label: "Account Hijack Risk", status: "MINIMAL", icon: CheckCircle2, color: "text-emerald-400" },
                  { label: "Phishing Sensitivity", status: "MODERATE", icon: AlertCircle, color: "text-amber-400" },
                ].map((row, i) => (
                  <div key={i} className="flex items-center justify-between py-4 border-b border-white/10">
                    <div className="flex items-center gap-3">
                      <row.icon className={cn("w-4 h-4", row.color)} />
                      <span className="text-sm font-bold">{row.label}</span>
                    </div>
                    <span className={cn("text-[10px] font-black tracking-widest uppercase", row.color)}>{row.status}</span>
                  </div>
                ))}
                <div className="mt-8">
                   <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-4">Risk Mitigation Strategy</p>
                   <div className="grid grid-cols-2 gap-4">
                      <div className="bg-white/5 p-4 rounded-2xl">
                         <p className="text-[10px] text-blue-400 font-bold mb-1">IMMEDIATE</p>
                         <p className="text-xs font-bold">Rotate API Keys</p>
                      </div>
                      <div className="bg-white/5 p-4 rounded-2xl">
                         <p className="text-[10px] text-emerald-400 font-bold mb-1">LONG-TERM</p>
                         <p className="text-xs font-bold">Encrypted Backup</p>
                      </div>
                   </div>
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ");
}
