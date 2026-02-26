/* ──────────────────────────────────────────────────────────────
   components/dashboard/LifeEventPanel.tsx – Life event triggers
   ────────────────────────────────────────────────────────────── */

import { motion } from "framer-motion";
import {
  HeartPulse,
  Briefcase,
  TrendingDown,
  Loader2,
  X,
} from "lucide-react";
import { useSimulationStore } from "@/store/simulationStore";
import { cn } from "@/lib/utils";

const events = [
  {
    id: "medical" as const,
    label: "Medical Emergency",
    icon: HeartPulse,
    color: "#ef4444",
    description: "Simulate ₹10L medical expense",
  },
  {
    id: "job_loss" as const,
    label: "Job Loss",
    icon: Briefcase,
    color: "#f59e0b",
    description: "Simulate 6-month income gap",
  },
];

export default function LifeEventPanel() {
  const {
    triggerLifeEvent,
    clearLifeEvent,
    lifeEventActive,
    activeLifeEvent,
    loadingLifeEvent,
  } = useSimulationStore();

  const handleTrigger = (eventType: "medical" | "job_loss") => {
    // Use demo corpus and withdrawal values
    triggerLifeEvent(eventType, 5000000, 600000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="glass-card p-4"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <TrendingDown className="w-4 h-4 text-orange-400" />
          <h3 className="text-xs font-semibold text-white/50 uppercase tracking-wider">
            Stress Test
          </h3>
        </div>
        {lifeEventActive && (
          <button
            onClick={clearLifeEvent}
            className="flex items-center gap-1 px-2 py-1 rounded-lg bg-white/5 hover:bg-white/8 text-[10px] text-white/40 hover:text-white/60 transition-all"
          >
            <X className="w-3 h-3" />
            Reset
          </button>
        )}
      </div>

      <div className="space-y-2">
        {events.map((event) => {
          const Icon = event.icon;
          const isActive = activeLifeEvent === event.id;
          const isLoading = loadingLifeEvent && isActive;

          return (
            <button
              key={event.id}
              onClick={() => handleTrigger(event.id)}
              disabled={loadingLifeEvent}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 text-left",
                isActive
                  ? "bg-white/8 border border-white/10"
                  : "bg-white/3 border border-transparent hover:bg-white/6 hover:border-white/8"
              )}
            >
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: `${event.color}15` }}
              >
                {isLoading ? (
                  <Loader2
                    className="w-4 h-4 animate-spin"
                    style={{ color: event.color }}
                  />
                ) : (
                  <Icon className="w-4 h-4" style={{ color: event.color }} />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-white/80">
                  {event.label}
                </p>
                <p className="text-[10px] text-white/30">{event.description}</p>
              </div>
              {isActive && (
                <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse-glow" />
              )}
            </button>
          );
        })}
      </div>

      {/* Market Crash (visual only – no backend endpoint) */}
      <button
        disabled
        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl mt-2 bg-white/2 border border-transparent text-left opacity-40 cursor-not-allowed"
      >
        <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 bg-red-500/10">
          <TrendingDown className="w-4 h-4 text-red-400" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium text-white/80">Market Crash</p>
          <p className="text-[10px] text-white/30">Coming soon</p>
        </div>
      </button>
    </motion.div>
  );
}
