/* ──────────────────────────────────────────────────────────────
   pages/Dashboard.tsx – Main Dashboard with 3-Column Layout
   ────────────────────────────────────────────────────────────── */

import { useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuthStore } from "@/store/authStore";
import { useSimulationStore } from "@/store/simulationStore";
import { cn } from "@/lib/utils";

// Layout Components
import Sidebar from "@/components/layout/Sidebar";
import TopNav from "@/components/layout/TopNav";

// Dashboard Components
import KPICard from "@/components/dashboard/KPICard";
import ProjectionChart from "@/components/dashboard/ProjectionChart";
import RiskDial from "@/components/dashboard/RiskDial";
import LifeEventPanel from "@/components/dashboard/LifeEventPanel";
import FraudCard from "@/components/dashboard/FraudCard";
import SustainabilityCard from "@/components/dashboard/SustainabilityCard";

// Icons
import { Activity, TrendingUp, Shield, Wallet, Zap, Fingerprint, ShieldCheck, AlertCircle } from "lucide-react";

export default function Dashboard() {
  const navigate = useNavigate();
  const { isAuthenticated, hasCompletedQuiz } = useAuthStore();
  const {
    riskScore,
    sustainabilityScore,
    fraudScore,
    fraudLevel,
    projectionData,
    lifeEventActive,
    lifeEventProjection,
    fetchAllData,
  } = useSimulationStore();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    if (!hasCompletedQuiz) {
      navigate("/quiz");
      return;
    }
    fetchAllData();
  }, [isAuthenticated, hasCompletedQuiz, navigate, fetchAllData]);

  if (!isAuthenticated || !hasCompletedQuiz) {
    return null;
  }

  const fraudDisplay = fraudLevel === "low" ? "LOW" : fraudLevel === "medium" ? "MODERATE" : "HIGH";

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans">
      <Sidebar />

      <div className="flex-1 flex flex-col ml-[260px] mr-[340px]">
        <TopNav />

        <main className="flex-1 p-8 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* Header / Intro */}
            <div className="flex items-center justify-between">
               <div>
                  <h1 className="text-3xl font-black text-slate-900 font-heading">Command Center</h1>
                  <p className="text-slate-500 font-medium">Monitoring your financial sustainability and protocol integrity.</p>
               </div>
               <div className="flex items-center gap-3">
                  <div className="flex -space-x-3">
                     {[1,2,3,4].map(i => (
                        <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200" />
                     ))}
                     <div className="w-8 h-8 rounded-full border-2 border-white bg-blue-600 flex items-center justify-center text-[10px] font-bold text-white z-10">
                        +12
                     </div>
                  </div>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Active Simulations</span>
               </div>
            </div>

            {/* KPI Row */}
            <div className="grid grid-cols-4 gap-6">
              <KPICard
                title="Risk Analysis"
                value={riskScore}
                icon={Activity}
                color={riskScore < 30 ? "green" : riskScore < 70 ? "orange" : "red"}
                numeric
              />
              <KPICard
                title="Sustainability"
                value={sustainabilityScore}
                suffix="%"
                icon={TrendingUp}
                color="green"
                numeric
              />
              <KPICard
                title="Fraud Index"
                value={fraudDisplay}
                icon={Shield}
                color={fraudLevel === "low" ? "green" : fraudLevel === "medium" ? "orange" : "red"}
              />
              <KPICard
                title="Monthly Target"
                value="12000"
                suffix="/MO"
                icon={Wallet}
                color="cyan"
                numeric
              />
            </div>

            {/* Middle Row - Chart + Assessments */}
            <div className="flex flex-col lg:flex-row gap-8">
               <div className="lg:flex-[2] bg-white rounded-[2.5rem] border border-slate-200 shadow-sm p-8 h-[550px]">
                  <div className="flex items-center justify-between mb-8">
                     <h3 className="font-bold text-lg text-slate-900">Capital Projection Protocol</h3>
                     <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                           <div className="w-2.5 h-2.5 rounded-full bg-blue-600" />
                           <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Baseline</span>
                        </div>
                     </div>
                  </div>
                  <div className="h-[430px]">
                    <ProjectionChart
                      data={projectionData}
                      lifeEventData={lifeEventProjection}
                      lifeEventActive={lifeEventActive}
                    />
                  </div>
               </div>

               <div className="lg:flex-1 space-y-8 h-[550px]">
                  {/* Security Status Card */}
                  <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm p-6">
                     <div className="flex items-center justify-between mb-6">
                        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Account Security</h4>
                        <span className="text-xs font-black text-emerald-500">82/100</span>
                     </div>
                     <div className="space-y-4">
                        <div className="flex items-center justify-between">
                           <span className="text-[10px] font-bold text-slate-500">PASSWORD</span>
                           <span className="text-[10px] font-bold text-emerald-500">STRONG</span>
                        </div>
                        <div className="flex items-center justify-between">
                           <span className="text-[10px] font-bold text-slate-500">BEHAVIOR</span>
                           <span className="text-[10px] font-bold text-blue-500">STABLE</span>
                        </div>
                        <div className="flex items-center justify-between">
                           <span className="text-[10px] font-bold text-slate-500">MFA</span>
                           <span className="text-[10px] font-bold text-amber-500">PENDING</span>
                        </div>
                     </div>
                     <button className="w-full mt-6 py-3 bg-slate-50 hover:bg-slate-100 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all">
                        Upgrade Protection
                     </button>
                  </div>

                  {/* Threat Monitor */}
                  <div className="bg-slate-900 rounded-[2.5rem] p-6 text-white relative overflow-hidden">
                     <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 blur-[40px] rounded-full" />
                     <h4 className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-6">Threat Monitor</h4>
                     <div className="space-y-4">
                        <div className="flex items-start gap-3">
                           <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                           <div>
                              <p className="text-[10px] font-bold">Node Sync Complete</p>
                              <p className="text-[8px] text-slate-400">12:10 System Integrity Verified</p>
                           </div>
                        </div>
                        <div className="flex items-start gap-3">
                           <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shadow-[0_0_8px_rgba(245,158,11,0.5)]" />
                           <div>
                              <p className="text-[10px] font-bold">Anomaly Scanned</p>
                              <p className="text-[8px] text-slate-400">14:05 Unknown location ping blocked</p>
                           </div>
                        </div>
                     </div>
                  </div>
                                                                                                                                                                                                                                                                                                                                                                                                                  </div>

                                                                                                                                                                                                                                                                                                                                                                                                                  <div className="lg:flex-1 bg-white rounded-[2.5rem] border border-slate-200 shadow-sm p-8 flex flex-col h-[550px]">
                                                                                                                                                                                                                                                                                                                                                                                                                     <h3 className="font-bold text-xs text-slate-400 uppercase tracking-[0.2em] mb-8">Risk Distribution</h3>
                                                                                                                                                                                                                                                                                                                                                                                                                     <div className="flex-1 flex flex-col items-center justify-center py-4">
                                                                                                                                                                                                                                                                                                                                                                                                                        <RiskDial score={riskScore} />
                                                                                                                                                                                                                                                                                                                                                                                                                     </div>
                  <div className="mt-8 p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-3">
                     <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold text-slate-500">LIQUIDITY</span>
                        <div className="w-24 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                           <div className="h-full bg-blue-600 w-3/4" />
                        </div>
                     </div>
                     <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold text-slate-500">VOLATILITY</span>
                        <div className="w-24 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                           <div className="h-full bg-amber-500 w-1/3" />
                        </div>
                     </div>
                  </div>
               </div>
            </div>

            {/* Bottom Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
               <LifeEventPanel />
               <div className="grid grid-cols-2 gap-6">
                  <SustainabilityCard 
                    score={sustainabilityScore} 
                    yearsLasted={32} 
                    projectionData={projectionData} 
                  />
                  <FraudCard 
                    score={fraudScore} 
                    level={fraudLevel} 
                  />
               </div>
            </div>
          </motion.div>
        </main>
      </div>

      {/* Right Panel - Tactical Feed */}
      <aside className="fixed right-0 top-0 w-[340px] h-screen bg-white/70 backdrop-blur-xl border-l border-slate-200 flex flex-col z-40">
        <div className="p-8 border-b border-slate-100">
          <div className="flex items-center justify-between">
             <h2 className="font-black text-xs text-slate-900 tracking-[0.2em] uppercase flex items-center gap-3">
               <Zap className="w-4 h-4 text-amber-500" />
               Tactical Feed
             </h2>
             <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Security Pulse */}
          <div className="bg-slate-900 rounded-[2rem] p-6 text-white relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 blur-[60px] rounded-full" />
            <div className="flex items-center gap-3 mb-6">
              <ShieldCheck className="w-5 h-5 text-blue-400" />
              <h3 className="font-bold text-xs uppercase tracking-widest">Sentinel Active</h3>
            </div>
            <div className="space-y-4">
               <div>
                  <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest mb-1">Session Integrity</p>
                  <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                     <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: "94%" }}
                        className="h-full bg-blue-500"
                     />
                  </div>
               </div>
               <div className="flex items-center justify-between">
                  <span className="text-[10px] text-slate-400 font-bold uppercase">Safe Nodes</span>
                  <span className="text-xs font-black text-emerald-400">SYNCED</span>
               </div>
            </div>
          </div>

          {/* AI Insights */}
          <div className="space-y-4">
             <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">AI Optimization Recommendations</h4>
             {[
               { icon: TrendingUp, msg: "SIP delta detected: +₹2,400 needed for target goal realization.", color: "text-blue-600", bg: "bg-blue-50" },
               { icon: Fingerprint, msg: "New hardware signature detected. Biometric verification suggested.", color: "text-amber-600", bg: "bg-amber-50" },
               { icon: AlertCircle, msg: "Inflation hedge inefficiency found in current simulation model.", color: "text-rose-600", bg: "bg-rose-50" },
             ].map((item, i) => (
                <div key={i} className="flex gap-4 p-4 rounded-2xl border border-slate-100 hover:border-blue-100 transition-all cursor-pointer">
                   <div className={cn("w-10 h-10 rounded-xl shrink-0 flex items-center justify-center", item.bg, item.color)}>
                      <item.icon className="w-5 h-5" />
                   </div>
                   <p className="text-xs font-bold text-slate-700 leading-relaxed">
                     {item.msg}
                   </p>
                </div>
             ))}
          </div>
        </div>

        {/* System Diagnostics Footer */}
        <div className="p-8 border-t border-slate-100 bg-slate-50/30">
           <div className="space-y-3">
              <StatusMini label="RISK ENGINE" status="ACTIVE" dot="bg-emerald-500" />
              <StatusMini label="AUTH NODE" status="VERIFIED" dot="bg-blue-500" />
              <StatusMini label="SYNC DELTA" status="0.4ms" dot="bg-slate-300" />
           </div>
        </div>
      </aside>
    </div>
  );
}

function StatusMini({ label, status, dot }: { label: string; status: string; dot: string }) {
  return (
    <div className="flex items-center justify-between">
       <div className="flex items-center gap-2">
          <div className={cn("w-1.5 h-1.5 rounded-full", dot)} />
          <span className="text-[9px] font-bold text-slate-400 tracking-widest uppercase">{label}</span>
       </div>
       <span className="text-[9px] font-black text-slate-900 tracking-widest uppercase">{status}</span>
    </div>
  );
}
