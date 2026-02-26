/* ──────────────────────────────────────────────────────────────
   components/dashboard/SustainabilityCard.tsx – Hero % display
   ────────────────────────────────────────────────────────────── */

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";

interface SustainabilityCardProps {
  score: number;
  yearsLasted: number;
  projectionData: { year: number; corpus: number }[];
  loading?: boolean;
}

export default function SustainabilityCard({
  score,
  yearsLasted,
  projectionData,
  loading,
}: SustainabilityCardProps) {
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    if (loading) return;
    let start = 0;
    const end = score;
    const duration = 1500;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      start = Math.round(eased * end);
      setAnimatedScore(start);
      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [score, loading]);

  // Simplified sparkline data (take every 3rd point)
  const sparkData = projectionData.filter((_, i) => i % 3 === 0);

  const scoreColor =
    score >= 70
      ? "#14b8a6"
      : score >= 40
        ? "#f59e0b"
        : "#ef4444";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="glass-card p-5 glow-teal relative overflow-hidden"
    >
      {/* Background sparkline */}
      <div className="absolute inset-0 opacity-20">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={sparkData}>
            <defs>
              <linearGradient id="sparkGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#14b8a6" stopOpacity={0.4} />
                <stop offset="100%" stopColor="#14b8a6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <Area
              type="monotone"
              dataKey="corpus"
              stroke="#14b8a6"
              strokeWidth={1.5}
              fill="url(#sparkGrad)"
              dot={false}
              isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Content */}
      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-3">
          <TrendingUp className="w-4 h-4 text-teal-400" />
          <h3 className="text-xs font-semibold text-white/50 uppercase tracking-wider">
            Sustainability
          </h3>
        </div>

        <div className="flex items-baseline gap-1 mb-1">
          <span
            className="text-5xl font-extrabold tracking-tight"
            style={{ color: scoreColor }}
          >
            {animatedScore}
          </span>
          <span
            className="text-2xl font-bold"
            style={{ color: scoreColor, opacity: 0.7 }}
          >
            %
          </span>
        </div>

        <p className="text-xs text-white/40 mb-2">
          30-Year Survival Probability
        </p>

        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded-full bg-white/5 text-[10px] text-white/50 font-medium">
            {yearsLasted} years projected
          </span>
        </div>
      </div>
    </motion.div>
  );
}
