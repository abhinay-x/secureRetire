/* ──────────────────────────────────────────────────────────────
   store/simulationStore.ts – Risk, Retirement & Fraud state
   ────────────────────────────────────────────────────────────── */

import { create } from "zustand";
import api from "@/lib/axios";
import type {
  RiskResult,
  RetirementResult,
  FraudResult,
  ProjectionYear,
  AuditEntry,
  RiskBreakdown,
  FraudTrigger,
} from "@/types/api";

interface SimulationState {
  // ── Scores ──────────────────────────────────────────────
  riskScore: number;
  riskCategory: string;
  riskBreakdown: RiskBreakdown[];

  sustainabilityScore: number;
  yearsLasted: number;
  insight: string;

  fraudScore: number;
  fraudLevel: "low" | "medium" | "high";
  fraudTriggers: FraudTrigger[];

  // ── Chart data ──────────────────────────────────────────
  projectionData: ProjectionYear[];
  lifeEventProjection: ProjectionYear[] | null;
  lifeEventActive: boolean;
  activeLifeEvent: string | null;

  // ── Audit trail ─────────────────────────────────────────
  auditLog: AuditEntry[];

  // ── Loading states ──────────────────────────────────────
  loadingRisk: boolean;
  loadingRetirement: boolean;
  loadingFraud: boolean;
  loadingLifeEvent: boolean;

  // ── Error states ────────────────────────────────────────
  errorRisk: string | null;
  errorRetirement: string | null;
  errorFraud: string | null;

  // ── Actions ─────────────────────────────────────────────
  fetchRiskScore: () => Promise<void>;
  fetchRetirementSimulation: (
    corpus: number,
    annualWithdrawal: number
  ) => Promise<void>;
  fetchFraudScore: () => Promise<void>;
  triggerLifeEvent: (
    eventType: "medical" | "job_loss",
    corpus: number,
    annualWithdrawal: number
  ) => Promise<void>;
  clearLifeEvent: () => void;
  addAuditEntry: (entry: AuditEntry) => void;
  loadDemoData: () => void;
  fetchAllData: () => Promise<void>;
  resetStore: () => void;
}

const initialState = {
  riskScore: 0,
  riskCategory: "low",
  riskBreakdown: [] as RiskBreakdown[],

  sustainabilityScore: 0,
  yearsLasted: 0,
  insight: "",

  fraudScore: 0,
  fraudLevel: "low" as const,
  fraudTriggers: [] as FraudTrigger[],

  projectionData: [] as ProjectionYear[],
  lifeEventProjection: null as ProjectionYear[] | null,
  lifeEventActive: false,
  activeLifeEvent: null as string | null,

  auditLog: [] as AuditEntry[],

  loadingRisk: false,
  loadingRetirement: false,
  loadingFraud: false,
  loadingLifeEvent: false,

  errorRisk: null as string | null,
  errorRetirement: null as string | null,
  errorFraud: null as string | null,
};

export const useSimulationStore = create<SimulationState>()((set, get) => ({
  ...initialState,

  fetchRiskScore: async () => {
    set({ loadingRisk: true, errorRisk: null });
    try {
      const { data } = await api.get<RiskResult>("/simulation/risk");
      set({
        riskScore: data.risk_score,
        riskCategory: data.category,
        riskBreakdown: data.breakdown,
        loadingRisk: false,
      });
    } catch (err: any) {
      const msg =
        err?.response?.data?.error || "Failed to fetch risk score";
      set({ loadingRisk: false, errorRisk: msg });
    }
  },

  fetchRetirementSimulation: async (
    corpus: number,
    annualWithdrawal: number
  ) => {
    set({ loadingRetirement: true, errorRetirement: null });
    try {
      const { data } = await api.post<RetirementResult>(
        "/simulation/retirement",
        {
          corpus,
          annual_withdrawal: annualWithdrawal,
        }
      );
      set({
        sustainabilityScore: data.sustainability_score,
        yearsLasted: data.years_lasted,
        projectionData: data.projection,
        insight: data.insight,
        loadingRetirement: false,
      });
    } catch (err: any) {
      const msg =
        err?.response?.data?.error || "Failed to run retirement simulation";
      set({ loadingRetirement: false, errorRetirement: msg });
    }
  },

  fetchFraudScore: async () => {
    set({ loadingFraud: true, errorFraud: null });
    try {
      const { data } = await api.get<FraudResult>("/fraud/score");
      set({
        fraudScore: data.fraud_score,
        fraudLevel: data.level,
        fraudTriggers: data.triggers,
        loadingFraud: false,
      });
    } catch (err: any) {
      const msg =
        err?.response?.data?.error || "Failed to fetch fraud score";
      set({ loadingFraud: false, errorFraud: msg });
    }
  },

  triggerLifeEvent: async (
    eventType: "medical" | "job_loss",
    corpus: number,
    annualWithdrawal: number
  ) => {
    set({ loadingLifeEvent: true });
    try {
      const { data } = await api.post<RetirementResult>(
        "/simulation/life-event",
        {
          corpus,
          annual_withdrawal: annualWithdrawal,
          life_event: eventType,
        }
      );
      set({
        lifeEventProjection: data.projection,
        lifeEventActive: true,
        activeLifeEvent: eventType,
        loadingLifeEvent: false,
      });
    } catch {
      set({ loadingLifeEvent: false });
    }
  },

  clearLifeEvent: () => {
    set({
      lifeEventProjection: null,
      lifeEventActive: false,
      activeLifeEvent: null,
    });
  },

  addAuditEntry: (entry: AuditEntry) => {
    set((state) => ({
      auditLog: [entry, ...state.auditLog],
    }));
  },

  // Fetch all dashboard data from API at once
  fetchAllData: async () => {
    const { fetchRiskScore, fetchFraudScore, fetchRetirementSimulation } =
      get();

    // Fire all API calls in parallel – each sets its own loading/error state
    await Promise.allSettled([
      fetchRiskScore(),
      fetchRetirementSimulation(5000000, 300000),
      fetchFraudScore(),
    ]);

    // If retirement simulation failed (no profile), fall back to demo data
    const state = get();
    if (state.projectionData.length === 0) {
      get().loadDemoData();
    }
  },

  loadDemoData: () => {
    // Generate realistic demo data for offline/demo mode
    const projectionData: ProjectionYear[] = Array.from(
      { length: 30 },
      (_, i) => ({
        year: 2025 + i,
        corpus: Math.max(0, 5000000 - i * 120000 + Math.random() * 200000),
      })
    );

    const demoAudit: AuditEntry[] = [
      {
        id: 1,
        user_id: 1,
        risk_score: 42,
        sustainability_score: 78,
        fraud_score: 12,
        event_type: "risk",
        timestamp: new Date(Date.now() - 86400000 * 0).toISOString(),
      },
      {
        id: 2,
        user_id: 1,
        risk_score: 45,
        sustainability_score: 75,
        fraud_score: 15,
        event_type: "retirement",
        timestamp: new Date(Date.now() - 86400000 * 1).toISOString(),
      },
      {
        id: 3,
        user_id: 1,
        risk_score: 38,
        sustainability_score: 82,
        fraud_score: 8,
        event_type: "fraud",
        timestamp: new Date(Date.now() - 86400000 * 2).toISOString(),
      },
      {
        id: 4,
        user_id: 1,
        risk_score: 50,
        sustainability_score: 70,
        fraud_score: 22,
        event_type: "life_event",
        timestamp: new Date(Date.now() - 86400000 * 3).toISOString(),
      },
      {
        id: 5,
        user_id: 1,
        risk_score: 35,
        sustainability_score: 85,
        fraud_score: 10,
        event_type: "risk",
        timestamp: new Date(Date.now() - 86400000 * 5).toISOString(),
      },
      {
        id: 6,
        user_id: 1,
        risk_score: 48,
        sustainability_score: 72,
        fraud_score: 18,
        event_type: "retirement",
        timestamp: new Date(Date.now() - 86400000 * 7).toISOString(),
      },
      {
        id: 7,
        user_id: 1,
        risk_score: 40,
        sustainability_score: 80,
        fraud_score: 14,
        event_type: "fraud",
        timestamp: new Date(Date.now() - 86400000 * 10).toISOString(),
      },
    ];

    set({
      riskScore: 42,
      riskCategory: "medium",
      riskBreakdown: [
        { rule: "Age factor (35)", points: 8 },
        { rule: "High expense ratio", points: 15 },
        { rule: "Low savings buffer", points: 12 },
        { rule: "Dependents (2)", points: 7 },
      ],
      sustainabilityScore: 78,
      yearsLasted: 24,
      insight:
        "Your retirement corpus is projected to last 24 years with a 78% sustainability score. Consider increasing monthly SIP contributions by ₹5,000 to extend coverage to 30+ years. Reducing discretionary spending by 10% would improve your sustainability score to 88%.",
      fraudScore: 12,
      fraudLevel: "low",
      fraudTriggers: [
        {
          trigger: "weak_password",
          active: false,
          description: "Password strength is adequate",
        },
        {
          trigger: "new_device",
          active: true,
          description: "Login from a new device detected",
        },
        {
          trigger: "large_withdrawal",
          active: false,
          description: "No large withdrawals detected",
        },
        {
          trigger: "failed_logins",
          active: false,
          description: "No suspicious login attempts",
        },
      ],
      projectionData,
      auditLog: demoAudit,
    });
  },

  resetStore: () => {
    set(initialState);
  },
}));
