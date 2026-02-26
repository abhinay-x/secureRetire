/* ──────────────────────────────────────────────────────────────
   pages/BeginnerDashboard.tsx – Simplified dashboard view
   ────────────────────────────────────────────────────────────── */

import { useEffect } from "react";
import { motion } from "framer-motion";
import { useSimulationStore } from "@/store/simulationStore";
import SustainabilityCard from "@/components/dashboard/SustainabilityCard";
import RiskCard from "@/components/dashboard/RiskCard";
import FraudCard from "@/components/dashboard/FraudCard";
import ProjectionChart from "@/components/dashboard/ProjectionChart";
import AIInsightBox from "@/components/dashboard/AIInsightBox";

export default function BeginnerDashboard() {
  const {
    riskScore,
    riskCategory,
    sustainabilityScore,
    yearsLasted,
    fraudScore,
    fraudLevel,
    projectionData,
    lifeEventProjection,
    lifeEventActive,
    insight,
    loadDemoData,
  } = useSimulationStore();

  useEffect(() => {
    // Load demo data if projection is empty (backend not connected)
    if (projectionData.length === 0) {
      loadDemoData();
    }
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="h-full flex flex-col gap-4 p-6 overflow-hidden"
    >
      {/* Row 1: Score Cards */}
      <div className="grid grid-cols-3 gap-4">
        <SustainabilityCard
          score={sustainabilityScore}
          yearsLasted={yearsLasted}
          projectionData={projectionData}
        />
        <RiskCard score={riskScore} category={riskCategory} />
        <FraudCard score={fraudScore} level={fraudLevel} />
      </div>

      {/* Row 2: Projection Chart */}
      <div className="flex-1 min-h-0">
        <ProjectionChart
          data={projectionData}
          lifeEventData={lifeEventProjection}
          lifeEventActive={lifeEventActive}
        />
      </div>

      {/* Row 3: AI Insight */}
      <AIInsightBox insight={insight} />
    </motion.div>
  );
}
