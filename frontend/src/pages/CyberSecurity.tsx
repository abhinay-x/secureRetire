import React from "react";
import { motion } from "framer-motion";
import Sidebar from "@/components/layout/Sidebar";
import TopNav from "@/components/layout/TopNav";
import {
   ShieldCheck,
   Activity,
   Zap,
   Lock,
   Globe,
   Fingerprint,
   Search,
   CheckCircle2,
   AlertTriangle,
   Radar,
   Bug,
   Mail,
   TrendingUp,
   FileText
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function CyberSecurity() {
   const securityThreats = [
      { name: "Phishing Attempt Blocked", risk: "LOW", time: "2h ago", origin: "Unknown (VPN)" },
      { name: "Anomalous Login Attempt", risk: "MEDIUM", time: "5h ago", origin: "Unknown (Proxy)" },
      { name: "Account Integrity Sync", risk: "LOW", time: "12h ago", origin: "System" },
   ];

   return (
      <div className="min-h-screen bg-slate-50 text-slate-900 flex">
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
                     <h1 className="text-3xl font-black text-slate-900 font-heading flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/20">
                           <ShieldCheck className="w-6 h-6" />
                        </div>
                        Security Center
                     </h1>
                     <p className="text-slate-500 mt-1 font-medium">Real-time threat monitoring and behavioral risk analysis</p>
                  </div>

                  <div className="flex items-center gap-4">
                     <div className="bg-emerald-50 px-4 py-2 rounded-xl flex items-center gap-3 border border-emerald-100">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-xs font-bold text-emerald-600 tracking-widest uppercase">Protocol Secured</span>
                     </div>
                     <button className="bg-white hover:bg-slate-50 border border-slate-200 text-slate-900 px-6 py-2.5 rounded-xl font-bold text-sm transition-all shadow-sm">
                        Run Full Diagnostic
                     </button>
                  </div>
               </motion.div>

               {/* ── Key Indicators ── */}
               <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <DiagnosticCard
                     label="Fraud Index"
                     value="12"
                     suffix="/100"
                     status="LOW RISK"
                     color="text-emerald-600"
                     bg="bg-emerald-50"
                     icon={Radar}
                  />
                  <DiagnosticCard
                     label="Data Integrity"
                     value="98"
                     suffix="%"
                     status="SECURE"
                     color="text-blue-600"
                     bg="bg-blue-50"
                     icon={Fingerprint}
                  />
                  <DiagnosticCard
                     label="Vulnerability Scan"
                     value="0"
                     suffix="ISSUES"
                     status="OPTIMAL"
                     color="text-indigo-600"
                     bg="bg-indigo-50"
                     icon={Bug}
                  />
                  <DiagnosticCard
                     label="Session Entropy"
                     value="HIGH"
                     suffix=""
                     status="STABLE"
                     color="text-amber-600"
                     bg="bg-amber-50"
                     icon={Lock}
                  />
               </div>

               <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Threat Feed & Simulation */}
                  <div className="lg:col-span-2 space-y-6">
                     <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm h-full">
                        <div className="flex items-center justify-between mb-8">
                           <h3 className="text-lg font-bold flex items-center gap-2">
                              <Zap className="w-5 h-5 text-amber-500" />
                              Threat Control & Simulation
                           </h3>
                           <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Sentinel Hyper-V Active</span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                           {[
                              { name: "Phishing Attack", desc: "Simulate credential harvesting link", icon: Mail },
                              { name: "Account Takeover", desc: "Simulate brute-force entry attempts", icon: Lock },
                              { name: "Investment Scam", desc: "Simulate fake high-yield protocol", icon: TrendingUp },
                              { name: "Malware Inject", desc: "Simulate session hijacking kit", icon: Bug },
                           ].map((sim, i) => (
                              <button key={i} className="flex flex-col items-start p-5 rounded-2xl bg-slate-50 border border-slate-100 hover:border-blue-500 hover:bg-blue-50 transition-all text-left group">
                                 <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                    <sim.icon className="w-5 h-5 text-slate-400 group-hover:text-blue-600" />
                                 </div>
                                 <h4 className="font-bold text-sm text-slate-900">{sim.name}</h4>
                                 <p className="text-[10px] text-slate-500 font-medium mt-1">{sim.desc}</p>
                              </button>
                           ))}
                        </div>

                        <div className="p-6 rounded-2xl bg-slate-900 text-white space-y-4">
                           <div className="flex items-center justify-between">
                              <span className="text-[10px] font-black text-blue-400 tracking-widest uppercase">Simulation Results</span>
                              <span className="text-[10px] text-slate-400">IMPACT ANALYSIS</span>
                           </div>
                           <p className="text-xs font-medium leading-relaxed opacity-80">
                              "If compromised by a high-level phishing protocol, your retirement sustainability probability drops by <span className="text-rose-400 font-bold">18.4%</span> due to potential capital draining and identity recovery cycles."
                           </p>
                        </div>
                     </div>
                  </div>

                  {/* Sidebar Widgets - Upgraded with Activity Map */}
                  <div className="space-y-8">
                     {/* Login Activity */}
                     <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm">
                        <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6">Recent Login Activity</h3>
                        <div className="space-y-4">
                           {[
                              { loc: "Bangalore, IN", device: "Chrome / MacOS", time: "Feb 27, 20:34", status: "VERIFIED" },
                              { loc: "New York, US", device: "Safari / iOS", time: "Feb 25, 12:10", status: "ANOMALY" },
                              { loc: "Singapore, SG", device: "Firefox / Linux", time: "Feb 22, 09:45", status: "VERIFIED" },
                           ].map((log, i) => (
                              <div key={i} className="flex gap-4 border-b border-slate-50 pb-4 last:border-0 last:pb-0">
                                 <div className={cn("w-2 h-2 rounded-full mt-1.5", log.status === 'VERIFIED' ? 'bg-emerald-500' : 'bg-amber-500')} />
                                 <div className="flex-1 min-w-0">
                                    <p className="text-xs font-bold text-slate-900 truncate">{log.loc}</p>
                                    <p className="text-[10px] text-slate-500">{log.device} • {log.time}</p>
                                 </div>
                                 <span className={cn("text-[8px] font-black tracking-widest px-2 py-1 rounded-full h-fit", log.status === 'VERIFIED' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600')}>
                                    {log.status}
                                 </span>
                              </div>
                           ))}
                        </div>
                     </div>
                     <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm">
                        <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6">Security Checklist</h3>
                        <div className="space-y-5">
                           <CheckItem label="High-Entropy Password" value={true} />
                           <CheckItem label="MFA Protocol Active" value={true} />
                           <CheckItem label="Trusted Device Fingerprint" value={true} />
                           <CheckItem label="Communication Encryption" value={false} />
                        </div>
                        <button className="w-full mt-8 py-4 rounded-xl bg-slate-900 hover:bg-black text-white text-xs font-bold transition-all shadow-lg shadow-slate-900/10">
                           Optimize Security Score
                        </button>
                     </div>

                     {/* Location Widget */}
                     <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm">
                        <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6">Verification Node</h3>
                        <div className="aspect-video rounded-2xl bg-slate-50 flex items-center justify-center relative overflow-hidden border border-slate-100">
                           <Globe className="w-16 h-16 text-slate-200" />
                           <motion.div
                              animate={{ scale: [1, 1.4, 1] }}
                              transition={{ duration: 2, repeat: Infinity }}
                              className="absolute top-1/2 left-1/2 -translate-x-4 -translate-y-2 w-3 h-3 bg-blue-600 rounded-full shadow-[0_0_15px_rgba(37,99,235,0.4)] border-2 border-white"
                           />
                        </div>
                        <div className="mt-6 space-y-3">
                           <div className="flex items-center justify-between text-xs font-medium">
                              <span className="text-slate-500">Access Point</span>
                              <span className="text-slate-900 font-bold">103.44.2.190</span>
                           </div>
                           <div className="flex items-center justify-between text-xs font-medium">
                              <span className="text-slate-500">Node Location</span>
                              <span className="text-slate-900 font-bold">Bangalore, IN</span>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>

               {/* AI Scam Awareness Assistant (Full Width) */}
               <div className="mt-8 bg-gradient-to-br from-blue-600 to-indigo-700 p-8 rounded-[3rem] text-white relative overflow-hidden shadow-[0_20px_50px_rgba(37,99,235,0.2)]">
                  <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 blur-[80px] rounded-full -mr-20 -mt-20" />
                  <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-400/10 blur-[60px] rounded-full -ml-20 -mb-20" />

                  <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                     <div>
                        <div className="flex items-center gap-4 mb-6">
                           <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center backdrop-blur-xl border border-white/30">
                              <Zap className="w-7 h-7 text-white" />
                           </div>
                           <div>
                              <h3 className="font-black text-2xl tracking-tight">Scam Awareness Assistant</h3>
                              <p className="text-xs text-blue-100 font-black uppercase tracking-[0.2em] mt-1">Sentinel AI Logic 2.0</p>
                           </div>
                        </div>
                        <div className="bg-white/10 backdrop-blur-md rounded-[2rem] p-8 border border-white/10 shadow-inner">
                           <p className="text-lg italic font-medium leading-relaxed">
                              "Did you know? <span className="text-blue-200 font-extrabold underline decoration-blue-400/50 underline-offset-4">78% of retirement fraud</span> begins with a simple sense of urgency. If an 'agent' asks you to 'Verify your corpus immediately' via a non-official link, it's a social engineering lock-pick. Always use your Verification Node."
                           </p>
                        </div>
                     </div>
                     <div className="grid grid-cols-2 gap-4">
                        {[
                           { label: "Scan SMS Links", icon: Mail },
                           { label: "Analyze Caller", icon: Lock },
                           { label: "Library of Scams", icon: FileText },
                           { label: "Report Anomaly", icon: AlertTriangle },
                        ].map((btn, i) => (
                           <button key={i} className="flex items-center gap-3 p-5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/10 transition-all font-bold text-sm">
                              <btn.icon className="w-5 h-5 opacity-70" />
                              {btn.label}
                           </button>
                        ))}
                     </div>
                  </div>
               </div>
            </main>
         </div>
      </div>
   );
}

function DiagnosticCard({ label, value, suffix, status, color, bg, icon: Icon }: any) {
   return (
      <div className="bg-white p-6 rounded-[2rem] border border-slate-200 hover:border-blue-200 transition-all shadow-sm group">
         <div className="flex items-center justify-between mb-5">
            <div className={`p-3 rounded-2xl ${bg} ${color}`}>
               <Icon className="w-6 h-6" />
            </div>
            <span className={`text-[10px] font-black tracking-widest px-3 py-1 rounded-full uppercase ${bg} ${color}`}>
               {status}
            </span>
         </div>
         <div className="flex items-baseline gap-1">
            <span className="text-3xl font-black text-slate-900 tracking-tight">{value}</span>
            <span className="text-slate-400 font-bold text-xs uppercase">{suffix}</span>
         </div>
         <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mt-1">
            {label}
         </p>
      </div>
   );
}

function CheckItem({ label, value }: { label: string; value: boolean }) {
   return (
      <div className="flex items-center justify-between">
         <span className="text-sm font-semibold text-slate-600">{label}</span>
         {value ? (
            <div className="w-5 h-5 rounded-full bg-emerald-50 flex items-center justify-center border border-emerald-100">
               <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
            </div>
         ) : (
            <div className="w-5 h-5 rounded-full border-2 border-slate-100" />
         )}
      </div>
   );
}
