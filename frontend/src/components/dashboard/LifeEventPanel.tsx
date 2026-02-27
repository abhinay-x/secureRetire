/* ──────────────────────────────────────────────────────────────
   components/dashboard/LifeEventPanel.tsx – Life Event Simulator
   ────────────────────────────────────────────────────────────── */

import { motion } from "framer-motion";
import { HeartPulse, Briefcase, Home, TrendingDown, Umbrella, Loader2, X, AlertTriangle } from "lucide-react";
import { useSimulationStore } from "@/store/simulationStore";
import { cn } from "@/lib/utils";

const events = [
  {
    id: "medical" as const,
    label: "Medical Emergency",
    icon: HeartPulse,
    color: "#FF2D55",
    impact: -18,
    description: "Major medical expense impact",
  },
  {
    id: "job_loss" as const,
    label: "Job Loss",
    icon: Briefcase,
    color: "#FF6B35",
    impact: -25,
    description: "6-month income interruption",
  },
  {
    id: "purchase" as const,
    label: "Major Purchase",
    icon: Home,
    color: "#FFD60A",
    impact: -12,
    description: "Property/vehicle acquisition (Demo)",
  },
  {
    id: "crash" as const,
    label: "Market Crash",
    icon: TrendingDown,
    color: "#FF2D55",
    impact: -22,
    description: "Portfolio devaluation (Demo)",
  },
  {
    id: "early_retire" as const,
    label: "Early Retirement",
    icon: Umbrella,
    color: "#00D4FF",
    impact: -15,
    description: "Accelerated timeline (Demo)",
  },
];

type SupportedEvent = "medical" | "job_loss";

const isSupported = (id: string): id is SupportedEvent => id === "medical" || id === "job_loss";

export default function LifeEventPanel() {
  const {
    triggerLifeEvent,
    clearLifeEvent,
    lifeEventActive,
    activeLifeEvent,
    loadingLifeEvent,
    sustainabilityScore,
  } = useSimulationStore();

  const handleTrigger = (eventId: string) => {
    if (isSupported(eventId)) {
      triggerLifeEvent(eventId, 5000000, 600000);
    }
  };

  const activeEvent = events.find((e) => e.id === activeLifeEvent);
  const newSustainability = activeEvent
    ? Math.max(0, sustainabilityScore + activeEvent.impact)
    : sustainabilityScore;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="card p-5"
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-semibold text-sm text-[#E8F4F8] uppercase tracking-wider">
            Stress Test Your Future
          </h3>
          <p className="font-medium text-sm text-[10px] text-[#5A8FAA] mt-1">
            Click any event to simulate impact on your retirement plan
          </p>
        </div>
        {lifeEventActive && (
          <button
            onClick={clearLifeEvent}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0C1624] border border-[#1E3A5F] hover:border-blue-200 font-medium text-sm text-[10px] text-[#5A8FAA] hover:text-blue-600 transition-all"
          >
            <X className="w-3 h-3" />
            RESET
          </button>
        )}
      </div>

      {/* Event Buttons Grid */}
      <div className="grid grid-cols-5 gap-2">
        {events.map((event) => {
          const Icon = event.icon;
          const isActive = activeLifeEvent === event.id;
          const isLoading = loadingLifeEvent && isActive;

          return (
            <button
              key={event.id}
              onClick={() => !isActive && handleTrigger(event.id)}
              disabled={loadingLifeEvent || (lifeEventActive && !isActive) || !isSupported(event.id)}
              className={cn(
                "flex flex-col items-center gap-2 p-3 rounded-lg border transition-all duration-300",
                isActive
                  ? "bg-[" + event.color + "]/20 border-[" + event.color + "] glow-" + (event.color === "#FF2D55" ? "red" : event.color === "#FF6B35" ? "orange" : event.color === "#FFD60A" ? "yellow" : "cyan")
                  : "bg-[#050A14] border-[#1E3A5F] hover:border-blue-200/50 hover:shadow-[0_0_15px_rgba(0,212,255,0.1)]",
                lifeEventActive && !isActive && "opacity-40 cursor-not-allowed"
              )}
              style={isActive ? { borderColor: event.color, backgroundColor: `${event.color}15` } : {}}
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 transition-all"
                style={{ backgroundColor: isActive ? `${event.color}30` : "#0C1624" }}
              >
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" style={{ color: event.color }} />
                ) : (
                  <Icon className="w-5 h-5" style={{ color: isActive ? event.color : "#5A8FAA" }} />
                )}
              </div>
              <span className="font-medium text-sm text-[10px] text-center" style={{ color: isActive ? event.color : "#E8F4F8" }}>
                {event.label}
              </span>
              {isActive && (
                <span className="font-medium text-sm text-[10px]" style={{ color: event.color }}>
                  {event.impact}%
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Alert Banner */}
      {lifeEventActive && activeEvent && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="mt-4 p-3 bg-[#FF2D55]/10 border border-[#FF2D55]/30 rounded-lg flex items-start gap-3"
        >
          <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-sm text-sm text-red-500">
              ⚠ ALERT: {activeEvent.label} reduces sustainability by {Math.abs(activeEvent.impact)}%.
            </p>
            <p className="font-medium text-sm text-xs text-[#5A8FAA] mt-1">
              Retirement age shifts to {68 - Math.floor(Math.abs(activeEvent.impact) / 5)}.
              Sustainability score: {sustainabilityScore}% → {newSustainability}%
            </p>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
