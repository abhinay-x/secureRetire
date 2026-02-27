/* ──────────────────────────────────────────────────────────────
   components/dashboard/AIInsightBox.tsx – Intelligence insight card
   ────────────────────────────────────────────────────────────── */

import { motion } from "framer-motion";
import { Brain, Sparkles } from "lucide-react";

interface AIInsightBoxProps {
  insight: string;
}

export default function AIInsightBox({ insight }: AIInsightBoxProps) {
  if (!insight) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.7 }}
      className="card p-4 relative overflow-hidden"
    >
      {/* Gradient border accent on left */}
      <div
        className="absolute left-0 top-0 bottom-0 w-[3px] rounded-l-lg"
        style={{
          background: "linear-gradient(180deg, #00D4FF, #00FF88)",
        }}
      />

      <div className="flex items-start gap-3 pl-3">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 bg-[#00D4FF]/10 mt-0.5">
          <Brain className="w-4 h-4 text-blue-600" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 mb-1.5">
            <h4 className="font-semibold text-xs text-[#5A8FAA] uppercase tracking-wider">
              AI Insight
            </h4>
            <Sparkles className="w-3 h-3 text-blue-600" />
          </div>
          <p className="font-medium text-sm text-xs text-[#E8F4F8]/70 leading-relaxed">{insight}</p>
        </div>
      </div>
    </motion.div>
  );
}
