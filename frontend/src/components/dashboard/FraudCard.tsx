/* ──────────────────────────────────────────────────────────────
   components/dashboard/FraudCard.tsx – Security score badge card
   ────────────────────────────────────────────────────────────── */

import { motion } from "framer-motion";
import { Shield, ShieldCheck, ShieldAlert, Fingerprint } from "lucide-react";
import { cn } from "@/lib/utils";

interface FraudCardProps {
  score: number;
  level: "low" | "medium" | "high";
  loading?: boolean;
}

export default function FraudCard({ score, level, loading }: FraudCardProps) {
  const Icon =
    level === "low" ? ShieldCheck : level === "medium" ? Shield : ShieldAlert;

  const levelLabel =
    level === "low" ? "Low Risk" : level === "medium" ? "Moderate" : "High Risk";

  const getLevelStyles = () => {
    if (level === "low") return { text: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-100" };
    if (level === "medium") return { text: "text-amber-600", bg: "bg-amber-50", border: "border-amber-100" };
    return { text: "text-rose-600", bg: "bg-rose-50", border: "border-rose-100" };
  };

  const styles = getLevelStyles();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm group hover:shadow-xl hover:-translate-y-1 transition-all h-full"
    >
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 rounded-xl bg-blue-50 text-blue-600">
           <Shield className="w-5 h-5" />
        </div>
        <h3 className="font-bold text-[11px] text-slate-400 uppercase tracking-widest">
          Fraud Sentinel
        </h3>
      </div>

      <div className="flex items-center gap-5">
        <div
          className={cn("w-16 h-16 rounded-[1.5rem] flex items-center justify-center border transition-all group-hover:scale-105", styles.bg, styles.text, styles.border)}
        >
          <Icon className="w-8 h-8" />
        </div>

        <div className="flex-1">
          <div className="flex items-baseline gap-1 mb-1">
            <span className="font-black text-4xl text-slate-900 font-heading">
              {loading ? "…" : score}
            </span>
            <span className="font-bold text-xs text-slate-400 uppercase">/ 100</span>
          </div>
          <span
            className={cn(
              "inline-flex px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border",
              styles.bg, styles.text, styles.border
            )}
          >
            {levelLabel}
          </span>
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-slate-100 flex items-center justify-between">
         <div className="flex items-center gap-2">
            <Fingerprint className="w-4 h-4 text-slate-300" />
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Identity Check</span>
         </div>
         <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Verified</span>
      </div>
    </motion.div>
  );
}
