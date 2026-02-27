/* ──────────────────────────────────────────────────────────────
   components/dashboard/FraudMonitorPanel.tsx – Fraud trigger list
   ────────────────────────────────────────────────────────────── */

import { motion } from "framer-motion";
import {
  ShieldAlert,
  KeyRound,
  Monitor,
  Banknote,
  UserX,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { FraudTrigger } from "@/types/api";

const triggerIcons: Record<string, React.ElementType> = {
  weak_password: KeyRound,
  new_device: Monitor,
  large_withdrawal: Banknote,
  failed_logins: UserX,
};

const triggerLabels: Record<string, string> = {
  weak_password: "Weak Password",
  new_device: "New Device",
  large_withdrawal: "Large Withdrawal",
  failed_logins: "Failed Logins",
};

interface FraudMonitorPanelProps {
  score: number;
  triggers: FraudTrigger[];
}

export default function FraudMonitorPanel({
  score,
  triggers,
}: FraudMonitorPanelProps) {
  // Meter arc calculations
  const meterPercentage = Math.min(score, 100) / 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="bg-white border border-slate-200 shadow-sm rounded-xl p-4"
    >
      <div className="flex items-center gap-2 mb-3">
        <ShieldAlert className="w-4 h-4 text-purple-400" />
        <h3 className="text-xs font-semibold text-white/50 uppercase tracking-wider">
          Fraud Monitor
        </h3>
      </div>

      {/* Meter bar */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[10px] text-white/30">Threat Level</span>
          <span className="text-[10px] font-semibold text-white/60">
            {score}/100
          </span>
        </div>
        <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${meterPercentage * 100}%` }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="h-full rounded-full"
            style={{
              background:
                score <= 30
                  ? "linear-gradient(90deg, #22c55e, #14b8a6)"
                  : score <= 60
                    ? "linear-gradient(90deg, #f59e0b, #ef4444)"
                    : "linear-gradient(90deg, #ef4444, #dc2626)",
            }}
          />
        </div>
      </div>

      {/* Trigger list */}
      <div className="space-y-1.5">
        {triggers.map((trigger) => {
          const Icon =
            triggerIcons[trigger.trigger] || ShieldAlert;
          const label =
            triggerLabels[trigger.trigger] || trigger.trigger;
          const StatusIcon = trigger.active ? AlertCircle : CheckCircle2;

          return (
            <div
              key={trigger.trigger}
              className={cn(
                "flex items-center gap-2.5 px-3 py-2 rounded-lg transition-all",
                trigger.active
                  ? "bg-red-500/8 border border-red-500/15"
                  : "bg-white/2 border border-transparent"
              )}
            >
              <Icon
                className="w-3.5 h-3.5 flex-shrink-0"
                style={{
                  color: trigger.active
                    ? "#ef4444"
                    : "rgba(255,255,255,0.25)",
                }}
              />
              <span
                className={cn(
                  "flex-1 text-xs",
                  trigger.active
                    ? "text-white/70 font-medium"
                    : "text-white/30"
                )}
              >
                {label}
              </span>
              <StatusIcon
                className="w-3.5 h-3.5"
                style={{
                  color: trigger.active ? "#ef4444" : "#22c55e",
                }}
              />
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
