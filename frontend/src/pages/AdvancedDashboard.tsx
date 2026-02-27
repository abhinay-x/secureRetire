/* ──────────────────────────────────────────────────────────────
   pages/AdvancedDashboard.tsx – Full-featured dashboard
   ────────────────────────────────────────────────────────────── */

import { useEffect } from "react";
import { motion } from "framer-motion";
import { useSimulationStore } from "@/store/simulationStore";
import RiskCard from "@/components/dashboard/RiskCard";
import SustainabilityCard from "@/components/dashboard/SustainabilityCard";
import FraudCard from "@/components/dashboard/FraudCard";
import ProjectionChart from "@/components/dashboard/ProjectionChart";
import LifeEventPanel from "@/components/dashboard/LifeEventPanel";
import FraudMonitorPanel from "@/components/dashboard/FraudMonitorPanel";
import AuditTable from "@/components/dashboard/AuditTable";
import AIInsightBox from "@/components/dashboard/AIInsightBox";

export default function AdvancedDashboard() {
  const {
    riskScore,
    riskCategory,
    sustainabilityScore,
    yearsLasted,
    fraudScore,
    fraudLevel,
    fraudTriggers,
    projectionData,
    lifeEventProjection,
    lifeEventActive,
    auditLog,
    insight,
    loadingRisk,
    loadingRetirement,
    loadingFraud,
    fetchAllData,
    loadDemoData,
  } = useSimulationStore();

  useEffect(() => {
    // Try fetching real API data first
    fetchAllData().catch(() => {
      // If all API calls fail, load demo data as fallback
      if (projectionData.length === 0) {
        loadDemoData();
      }
    });
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="h-full flex flex-col gap-3 p-5 overflow-hidden"
    >
      {/* Row 1: Score Cards ─────────────────────────────────── */}
      <div className="grid grid-cols-3 gap-3">
        <SustainabilityCard
          score={sustainabilityScore}
          yearsLasted={yearsLasted}
          projectionData={projectionData}
          loading={loadingRetirement}
        />
        <RiskCard
          score={riskScore}
          category={riskCategory}
          loading={loadingRisk}
        />
        <FraudCard
          score={fraudScore}
          level={fraudLevel}
          loading={loadingFraud}
        />
      </div>

      {/* Row 2: Projection Chart + AI Insight ──────────────── */}
      <div className="flex flex-col gap-2">
        <ProjectionChart
          data={projectionData}
          lifeEventData={lifeEventProjection}
          lifeEventActive={lifeEventActive}
        />
        <AIInsightBox insight={insight} />
      </div>

      {/* Row 3: Bottom Panels ──────────────────────────────── */}
      <div className="grid grid-cols-3 gap-3 min-h-0">
        <LifeEventPanel />
        <FraudMonitorPanel score={fraudScore} triggers={fraudTriggers} />
        <AuditTable entries={auditLog} />
      </div>
    </motion.div>
  );
}
