/* ──────────────────────────────────────────────────────────────
   components/dashboard/ProjectionChart.tsx – Recharts line chart
   ────────────────────────────────────────────────────────────── */

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Area,
  AreaChart,
  ReferenceLine,
} from "recharts";
import { BarChart3, ToggleLeft, ToggleRight } from "lucide-react";
import { formatCompact } from "@/lib/utils";
import type { ProjectionYear } from "@/types/api";

interface ProjectionChartProps {
  data: ProjectionYear[];
  lifeEventData?: ProjectionYear[] | null;
  lifeEventActive: boolean;
}

/* eslint-disable @typescript-eslint/no-explicit-any */
function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;

  return (
    <div
      className="glass-card px-4 py-3 rounded-xl"
      style={{ minWidth: 160 }}
    >
      <p className="text-xs text-white/50 font-medium mb-1">Year {label}</p>
      {payload.map((entry: any, idx: number) => (
        <p
          key={idx}
          className="text-sm font-semibold flex items-center gap-2"
          style={{ color: entry.color }}
        >
          <span
            className="w-2 h-2 rounded-full inline-block"
            style={{ background: entry.color }}
          />
          {formatCompact(entry.value)}
        </p>
      ))}
    </div>
  );
}

export default function ProjectionChart({
  data,
  lifeEventData,
  lifeEventActive,
}: ProjectionChartProps) {
  const [showCompare, setShowCompare] = useState(true);

  // Merge data for comparison
  const mergedData = data.map((d, i) => ({
    year: d.year,
    normal: d.corpus,
    event: lifeEventData?.[i]?.corpus ?? null,
  }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="glass-card p-5"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-blue-400" />
          <h3 className="text-xs font-semibold text-white/50 uppercase tracking-wider">
            Corpus Projection
          </h3>
        </div>

        {lifeEventActive && (
          <button
            onClick={() => setShowCompare(!showCompare)}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/8 text-[10px] font-medium text-white/50 hover:text-white/70 transition-all"
          >
            {showCompare ? (
              <ToggleRight className="w-3.5 h-3.5 text-teal-400" />
            ) : (
              <ToggleLeft className="w-3.5 h-3.5" />
            )}
            Compare
          </button>
        )}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 mb-3">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-[2px] rounded-full bg-teal-400" />
          <span className="text-[10px] text-white/40">Normal Scenario</span>
        </div>
        {lifeEventActive && showCompare && (
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-[2px] rounded-full bg-red-400" />
            <span className="text-[10px] text-white/40">With Life Event</span>
          </div>
        )}
      </div>

      {/* Chart */}
      <div className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={mergedData}>
            <defs>
              <linearGradient id="normalGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#14b8a6" stopOpacity={0.2} />
                <stop offset="100%" stopColor="#14b8a6" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="eventGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ef4444" stopOpacity={0.15} />
                <stop offset="100%" stopColor="#ef4444" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(255,255,255,0.04)"
              vertical={false}
            />
            <XAxis
              dataKey="year"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 10, fill: "rgba(255,255,255,0.3)" }}
              interval="preserveStartEnd"
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 10, fill: "rgba(255,255,255,0.3)" }}
              tickFormatter={(v) => formatCompact(v)}
              width={60}
            />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceLine
              y={0}
              stroke="rgba(239,68,68,0.3)"
              strokeDasharray="4 4"
            />
            <Area
              type="monotone"
              dataKey="normal"
              stroke="#14b8a6"
              strokeWidth={2}
              fill="url(#normalGrad)"
              dot={false}
              activeDot={{
                r: 4,
                stroke: "#14b8a6",
                strokeWidth: 2,
                fill: "#0f172a",
              }}
              animationDuration={1500}
              animationEasing="ease-out"
            />
            {lifeEventActive && showCompare && (
              <Area
                type="monotone"
                dataKey="event"
                stroke="#ef4444"
                strokeWidth={2}
                strokeDasharray="4 4"
                fill="url(#eventGrad)"
                dot={false}
                activeDot={{
                  r: 4,
                  stroke: "#ef4444",
                  strokeWidth: 2,
                  fill: "#0f172a",
                }}
                animationDuration={1500}
                animationEasing="ease-out"
              />
            )}
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
