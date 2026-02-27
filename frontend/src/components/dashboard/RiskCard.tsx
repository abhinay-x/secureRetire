/* ──────────────────────────────────────────────────────────────
   components/dashboard/RiskCard.tsx – Circular progress ring card
   ────────────────────────────────────────────────────────────── */

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { AlertTriangle } from "lucide-react";
import { cn, getRiskColor, getRiskGlow } from "@/lib/utils";

interface RiskCardProps {
  score: number;
  category: string;
  loading?: boolean;
}

export default function RiskCard({ score, category, loading }: RiskCardProps) {
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    if (loading) return;
    let start = 0;
    const end = score;
    const duration = 1200;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      start = Math.round(eased * end);
      setAnimatedScore(start);
      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [score, loading]);

  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

  const strokeColor =
    category === "low"
      ? "#22c55e"
      : category === "medium"
        ? "#f59e0b"
        : "#ef4444";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className={cn("bg-white border border-slate-200 shadow-sm rounded-xl p-5 flex items-center gap-5", getRiskGlow(category))}
    >
      {/* SVG Ring */}
      <div className="relative w-24 h-24 flex-shrink-0">
        <svg className="w-full h-full" viewBox="0 0 100 100">
          {/* Background ring */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="6"
          />
          {/* Progress ring */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke={strokeColor}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="progress-ring-circle"
            style={{ filter: `drop-shadow(0 0 6px ${strokeColor}40)` }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold text-white">{animatedScore}</span>
          <span className="text-[10px] text-white/40 uppercase tracking-wider">
            / 100
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <AlertTriangle className="w-4 h-4 text-white/40" />
          <h3 className="text-xs font-semibold text-white/50 uppercase tracking-wider">
            Risk Score
          </h3>
        </div>
        <p
          className={cn(
            "text-lg font-bold capitalize",
            getRiskColor(category)
          )}
        >
          {loading ? "…" : category}
        </p>
        <p className="text-xs text-white/30 mt-1">
          Based on profile analysis
        </p>
      </div>
    </motion.div>
  );
}
