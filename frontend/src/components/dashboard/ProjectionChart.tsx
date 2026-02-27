/* ──────────────────────────────────────────────────────────────
   components/dashboard/ProjectionChart.tsx – Wealth Trajectory Chart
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
import type { ProjectionYear } from "@/types/api";

interface ProjectionChartProps {
  data: ProjectionYear[];
  lifeEventData?: ProjectionYear[] | null;
  lifeEventActive: boolean;
}

function formatCompact(value: number): string {
  if (value >= 10000000) return `₹${(value / 10000000).toFixed(1)}Cr`;
  if (value >= 100000) return `₹${(value / 100000).toFixed(1)}L`;
  if (value >= 1000) return `₹${(value / 1000).toFixed(0)}K`;
  return `₹${value}`;
}

/* eslint-disable @typescript-eslint/no-explicit-any */
function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;

  return (
    <div className="bg-[#0C1624] border border-[#1E3A5F] rounded-lg px-4 py-3 shadow-lg">
      <p className="font-medium text-sm text-xs text-[#5A8FAA] mb-2">Year {label}</p>
      {payload.map((entry: any, idx: number) => (
        <p key={idx} className="font-medium text-sm text-sm flex items-center gap-2" style={{ color: entry.color }}>
          <span className="w-2 h-2 rounded-full inline-block" style={{ background: entry.color }} />
          {entry.name}: {formatCompact(entry.value)}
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
      className="card p-5 h-full flex flex-col"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-blue-600" />
          <h3 className="font-semibold text-xs text-[#E8F4F8] uppercase tracking-wider">
            Wealth Trajectory — Next 30 Years
          </h3>
        </div>
        <span className="font-medium text-sm text-[10px] text-[#5A8FAA]">
          Monte Carlo: 100 Simulations · Confidence: 83%
        </span>
      </div>

      <div className="flex items-center gap-4 mb-3">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-[2px] rounded-full bg-[#00D4FF]" />
          <span className="font-medium text-sm text-[10px] text-[#5A8FAA]">Projected Savings</span>
        </div>
        {lifeEventActive && showCompare && (
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-[2px] rounded-full bg-[#FF6B35]" />
            <span className="font-medium text-sm text-[10px] text-[#5A8FAA]">With Life Event</span>
          </div>
        )}
        {lifeEventActive && (
          <button
            onClick={() => setShowCompare(!showCompare)}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#0C1624] border border-[#1E3A5F] hover:border-blue-200 font-medium text-sm text-[10px] text-[#5A8FAA] hover:text-blue-600 transition-all ml-auto"
          >
            {showCompare ? <ToggleRight className="w-3.5 h-3.5 text-blue-600" /> : <ToggleLeft className="w-3.5 h-3.5" />}
            Compare
          </button>
        )}
      </div>

      <div className="flex-1 min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={mergedData}>
            <defs>
              <linearGradient id="normalGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#00D4FF" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#00D4FF" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="eventGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FF6B35" stopOpacity={0.2} />
                <stop offset="100%" stopColor="#FF6B35" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1E3A5F" vertical={false} />
            <XAxis
              dataKey="year"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 10, fill: "#5A8FAA", fontFamily: "JetBrains Mono" }}
              interval="preserveStartEnd"
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 10, fill: "#5A8FAA", fontFamily: "JetBrains Mono" }}
              tickFormatter={(v) => formatCompact(v)}
              width={60}
            />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceLine y={0} stroke="#FF2D55" strokeDasharray="4 4" opacity={0.5} />
            <Area
              type="monotone"
              dataKey="normal"
              name="Normal Scenario"
              stroke="#00D4FF"
              strokeWidth={2}
              fill="url(#normalGrad)"
              dot={false}
              activeDot={{ r: 4, stroke: "#00D4FF", strokeWidth: 2, fill: "#050A14" }}
              animationDuration={1500}
              animationEasing="ease-out"
            />
            {lifeEventActive && showCompare && (
              <Area
                type="monotone"
                dataKey="event"
                name="With Life Event"
                stroke="#FF6B35"
                strokeWidth={2}
                strokeDasharray="4 4"
                fill="url(#eventGrad)"
                dot={false}
                activeDot={{ r: 4, stroke: "#FF6B35", strokeWidth: 2, fill: "#050A14" }}
                animationDuration={1500}
                animationEasing="ease-out"
              />
            )}
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {lifeEventActive && (
        <div className="mt-3 p-2 bg-[#FF2D55]/10 border border-[#FF2D55]/30 rounded-lg">
          <p className="font-medium text-sm text-xs text-red-500">
            ⚠ LIFE EVENT ACTIVE: Simulation running with adjusted parameters
          </p>
        </div>
      )}
    </motion.div>
  );
}
