/* ──────────────────────────────────────────────────────────────
   components/dashboard/SustainabilityCard.tsx – Hero % display
   ────────────────────────────────────────────────────────────── */

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { TrendingUp, Sparkles } from "lucide-react";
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

  const sparkData = projectionData.filter((_, i) => i % 3 === 0);

  const getScoreInfo = (s: number) => {
    if (s >= 70) return { color: "text-emerald-600", bg: "bg-emerald-50", stroke: "#10b981" };
    if (s >= 40) return { color: "text-amber-600", bg: "bg-amber-50", stroke: "#f59e0b" };
    return { color: "text-rose-600", bg: "bg-rose-50", stroke: "#f43f5e" };
  };

  const info = getScoreInfo(score);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm relative overflow-hidden group hover:shadow-xl hover:-translate-y-1 transition-all"
    >
      {/* Background sparkline */}
      <div className="absolute inset-x-0 bottom-0 h-1/2 opacity-20 group-hover:opacity-30 transition-opacity">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={sparkData}>
            <defs>
              <linearGradient id="sustainGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={info.stroke} stopOpacity={0.4} />
                <stop offset="100%" stopColor={info.stroke} stopOpacity={0} />
              </linearGradient>
            </defs>
            <Area
              type="monotone"
              dataKey="corpus"
              stroke={info.stroke}
              strokeWidth={2}
              fill="url(#sustainGrad)"
              dot={false}
              isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Content */}
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-6">
           <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-blue-50 text-blue-600">
                <TrendingUp className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-[11px] text-slate-400 uppercase tracking-widest">
                Sustainability
              </h3>
           </div>
           <Sparkles className="w-4 h-4 text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>

        <div className="flex items-baseline gap-1 mb-1">
          <span className={`font-black text-6xl tracking-tight font-heading ${info.color}`}>
            {animatedScore}
          </span>
          <span className={`font-black text-3xl font-heading opacity-60 ${info.color}`}>
            %
          </span>
        </div>

        <p className="font-bold text-xs text-slate-500 mb-6">
          30-Year Survival Probability
        </p>

        <div className="flex items-center gap-2">
          <span className={`px-4 py-1.5 rounded-full font-bold text-[10px] uppercase tracking-widest border ${info.bg} ${info.color} border-current/10`}>
            {yearsLasted} Years Projected
          </span>
        </div>
      </div>
    </motion.div>
  );
}
