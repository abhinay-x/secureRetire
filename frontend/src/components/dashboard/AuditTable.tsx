/* ──────────────────────────────────────────────────────────────
   components/dashboard/AuditTable.tsx – Scrollable audit trail
   ────────────────────────────────────────────────────────────── */

import { motion } from "framer-motion";
import { ScrollText } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import type { AuditEntry } from "@/types/api";

interface AuditTableProps {
  entries: AuditEntry[];
}

const eventColors: Record<string, string> = {
  risk: "bg-yellow-500/20 text-yellow-400",
  retirement: "bg-teal-500/20 text-teal-400",
  life_event: "bg-orange-500/20 text-orange-400",
  fraud: "bg-purple-500/20 text-purple-400",
};

export default function AuditTable({ entries }: AuditTableProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
      className="bg-white border border-slate-200 shadow-sm rounded-xl p-4 flex flex-col"
      style={{ maxHeight: 260 }}
    >
      <div className="flex items-center gap-2 mb-3">
        <ScrollText className="w-4 h-4 text-blue-400" />
        <h3 className="text-xs font-semibold text-white/50 uppercase tracking-wider">
          Audit Trail
        </h3>
        <span className="ml-auto text-[10px] text-white/20">
          {entries.length} events
        </span>
      </div>

      {/* Header */}
      <div className="grid grid-cols-5 gap-2 px-2 pb-2 border-b border-white/6 text-[10px] text-white/30 uppercase tracking-wider font-medium">
        <span>Date</span>
        <span>Event</span>
        <span className="text-right">Risk</span>
        <span className="text-right">Sustain.</span>
        <span className="text-right">Fraud</span>
      </div>

      {/* Rows */}
      <div className="flex-1 overflow-y-auto mt-1 space-y-0.5">
        {entries.length === 0 ? (
          <p className="text-center text-xs text-white/20 py-6">
            No audit records yet
          </p>
        ) : (
          entries.map((entry, idx) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="grid grid-cols-5 gap-2 px-2 py-1.5 rounded-lg hover:bg-white/3 transition-colors"
            >
              <span className="text-[11px] text-white/40">
                {format(new Date(entry.timestamp), "dd MMM")}
              </span>
              <span>
                <span
                  className={cn(
                    "inline-block px-1.5 py-0.5 rounded text-[9px] font-semibold uppercase",
                    eventColors[entry.event_type] || "bg-gray-500/20 text-gray-400"
                  )}
                >
                  {entry.event_type.replace("_", " ")}
                </span>
              </span>
              <span className="text-right text-[11px] text-white/50 font-medium text-sm">
                {entry.risk_score != null ? entry.risk_score : "—"}
              </span>
              <span className="text-right text-[11px] text-white/50 font-medium text-sm">
                {entry.sustainability_score != null
                  ? `${entry.sustainability_score}%`
                  : "—"}
              </span>
              <span className="text-right text-[11px] text-white/50 font-medium text-sm">
                {entry.fraud_score != null ? entry.fraud_score : "—"}
              </span>
            </motion.div>
          ))
        )}
      </div>
    </motion.div>
  );
}
