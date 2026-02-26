/* ──────────────────────────────────────────────────────────────
   components/dashboard/FraudCard.tsx – Security score badge card
   ────────────────────────────────────────────────────────────── */

import { motion } from "framer-motion";
import { Shield, ShieldCheck, ShieldAlert } from "lucide-react";
import { cn, getFraudBadgeColor } from "@/lib/utils";

interface FraudCardProps {
  score: number;
  level: "low" | "medium" | "high";
  loading?: boolean;
}

export default function FraudCard({ score, level, loading }: FraudCardProps) {
  const Icon =
    level === "low" ? ShieldCheck : level === "medium" ? Shield : ShieldAlert;

  const levelLabel =
    level === "low" ? "Secure" : level === "medium" ? "Caution" : "At Risk";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="glass-card p-5 glow-purple"
    >
      <div className="flex items-center gap-2 mb-3">
        <Shield className="w-4 h-4 text-purple-400" />
        <h3 className="text-xs font-semibold text-white/50 uppercase tracking-wider">
          Fraud Score
        </h3>
      </div>

      <div className="flex items-center gap-4">
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center"
          style={{
            background:
              level === "low"
                ? "rgba(34,197,94,0.1)"
                : level === "medium"
                  ? "rgba(245,158,11,0.1)"
                  : "rgba(239,68,68,0.1)",
          }}
        >
          <Icon
            className="w-7 h-7"
            style={{
              color:
                level === "low"
                  ? "#22c55e"
                  : level === "medium"
                    ? "#f59e0b"
                    : "#ef4444",
            }}
          />
        </div>

        <div className="flex-1">
          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-3xl font-bold text-white">
              {loading ? "…" : score}
            </span>
            <span className="text-sm text-white/30">/ 100</span>
          </div>
          <span
            className={cn(
              "inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-semibold border",
              getFraudBadgeColor(level)
            )}
          >
            {levelLabel}
          </span>
        </div>
      </div>

      <p className="text-xs text-white/30 mt-3">
        {level === "low"
          ? "No suspicious activity detected"
          : level === "medium"
            ? "Minor security flags detected"
            : "Multiple security alerts active"}
      </p>
    </motion.div>
  );
}
