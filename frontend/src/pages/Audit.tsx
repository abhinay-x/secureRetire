/* ──────────────────────────────────────────────────────────────
   pages/Audit.tsx – System Audit Trail (Terminal Aesthetic)
   ────────────────────────────────────────────────────────────── */

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/store/authStore";
import { useSimulationStore } from "@/store/simulationStore";
import Sidebar from "@/components/layout/Sidebar";
import TopNav from "@/components/layout/TopNav";
import { FileText, ChevronDown, ChevronRight, Terminal } from "lucide-react";
import type { AuditEntry } from "@/types/api";
import { cn } from "@/lib/utils";

const filters = ["ALL", "RISK", "SIMULATION", "FRAUD", "LOGIN", "BEHAVIOR"];

export default function Audit() {
  const navigate = useNavigate();
  const { isAuthenticated, hasCompletedQuiz } = useAuthStore();
  const { auditLog } = useSimulationStore();

  const [activeFilter, setActiveFilter] = useState("ALL");
  const [expandedRows, setExpandedRows] = useState<Set<number>>(new Set());

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    if (!hasCompletedQuiz) {
      navigate("/quiz");
      return;
    }
  }, [isAuthenticated, hasCompletedQuiz, navigate]);

  const filteredLog = auditLog.filter((entry) => {
    if (activeFilter === "ALL") return true;
    return entry.event_type.toUpperCase() === activeFilter;
  });

  const toggleRow = (id: number) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedRows(newExpanded);
  };

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toISOString().replace("T", " ").slice(0, 19);
  };

  const getEventColor = (type: string) => {
    const colors: Record<string, string> = {
      risk: "#00D4FF",
      simulation: "#00FF88",
      fraud: "#FF9500",
      login: "#FFD700",
      life_event: "#FF2D55",
    };
    return colors[type] || "#4A7A9B";
  };

  const getDelta = (entry: AuditEntry) => {
    if (entry.event_type === "risk" && entry.risk_score !== undefined) {
      return { value: entry.risk_score, suffix: " pts" };
    }
    if (entry.event_type === "simulation" && entry.sustainability_score !== undefined) {
      return { value: `+${entry.sustainability_score}%`, suffix: "" };
    }
    if (entry.event_type === "fraud") {
      return { value: "⚠️", suffix: "" };
    }
    return { value: "—", suffix: "" };
  };

  if (!isAuthenticated || !hasCompletedQuiz) {
    return null;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar />

      <div className="flex-1 flex flex-col ml-[240px]">
        <TopNav />

        <main className="flex-1 p-6 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <Terminal className="w-6 h-6 text-blue-600" />
                <div>
                  <h1 className="font-semibold text-xl text-blue-600 tracking-wider">
                    SYSTEM AUDIT TRAIL
                  </h1>
                  <p className="font-medium text-sm text-xs text-slate-500">
                    {auditLog.length} EVENTS RECORDED
                  </p>
                </div>
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex gap-1 mb-6">
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-2 font-medium text-sm text-xs tracking-wider rounded-lg transition-all ${activeFilter === filter
                    ? "bg-[rgba(0,212,255,0.2)] text-blue-600 border border-[rgba(0,212,255,0.3)]"
                    : "text-slate-500 hover:text-slate-900 hover:bg-blue-50"
                    }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            {/* Audit Table */}
            <div className="bg-white border border-slate-200 shadow-sm rounded-xl overflow-hidden">
              {/* Table Header */}
              <div className="grid grid-cols-[180px_120px_1fr_100px_100px_60px] gap-4 p-4 border-b border-slate-200 bg-blue-50 font-medium text-sm text-xs text-slate-500 uppercase tracking-wider">
                <span>Timestamp</span>
                <span>Type</span>
                <span>Action</span>
                <span>Delta</span>
                <span>Risk Impact</span>
                <span></span>
              </div>

              {/* Table Rows */}
              <div className="divide-y divide-[rgba(0,212,255,0.08)]">
                {filteredLog.map((entry, index) => {
                  const delta = getDelta(entry);
                  const isExpanded = expandedRows.has(entry.id);
                  const riskImpact = entry.event_type === 'fraud' ? 'Medium' : entry.event_type === 'life_event' ? 'High' : entry.event_type === 'risk' ? 'Low' : 'None';

                  return (
                    <motion.div
                      key={entry.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.05 }}
                      className="group"
                    >
                      <div
                        onClick={() => toggleRow(entry.id)}
                        className="grid grid-cols-[180px_120px_1fr_100px_100px_60px] gap-4 p-4 font-medium text-sm text-sm cursor-pointer hover:bg-blue-50 transition-colors items-center"
                      >
                        <span className="text-slate-500">{formatDate(entry.timestamp)}</span>
                        <span
                          className="uppercase font-bold"
                          style={{ color: getEventColor(entry.event_type) }}
                        >
                          {entry.event_type}
                        </span>
                        <span className="text-slate-900">
                          {entry.event_type === "risk" && "Score Recalculated"}
                          {entry.event_type === "simulation" && "Monte Carlo Run"}
                          {entry.event_type === "fraud" && "New Login Location Detected"}
                          {entry.event_type === "life_event" && "Medical Emergency Simulated"}
                        </span>
                        <span style={{ color: getEventColor(entry.event_type) }}>
                          {delta.value}{delta.suffix}
                        </span>
                        <span>
                          <span className={cn("px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest",
                            riskImpact === 'High' ? 'bg-rose-50 text-rose-600' :
                              riskImpact === 'Medium' ? 'bg-amber-50 text-amber-600' :
                                riskImpact === 'Low' ? 'bg-blue-50 text-blue-600' : 'bg-slate-50 text-slate-400')}>
                            {riskImpact}
                          </span>
                        </span>
                        <span className="flex justify-center">
                          {isExpanded ? (
                            <ChevronDown className="w-4 h-4 text-slate-500" />
                          ) : (
                            <ChevronRight className="w-4 h-4 text-slate-500" />
                          )}
                        </span>
                      </div>

                      {/* Expanded JSON */}
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="bg-slate-900 p-4 border-l-2 border-blue-200"
                        >
                          <pre className="font-medium text-sm text-xs text-blue-300 overflow-x-auto">
                            {JSON.stringify(
                              {
                                id: entry.id,
                                user_id: entry.user_id,
                                risk_score: entry.risk_score,
                                sustainability_score: entry.sustainability_score,
                                fraud_score: entry.fraud_score,
                                event_type: entry.event_type,
                                timestamp: entry.timestamp,
                                metadata: {
                                  ip_address: "192.168.1.***",
                                  user_agent: "SecureRetire/1.0",
                                  session_id: `sess_${Math.random().toString(36).substring(7)}`,
                                },
                              },
                              null,
                              2
                            )}
                          </pre>
                        </motion.div>
                      )}
                    </motion.div>
                  );
                })}
              </div>

              {filteredLog.length === 0 && (
                <div className="p-8 text-center">
                  <FileText className="w-8 h-8 text-slate-500 mx-auto mb-2" />
                  <p className="font-medium text-sm text-sm text-slate-500">
                    No events found for this filter
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
}
