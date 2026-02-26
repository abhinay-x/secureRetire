/* ──────────────────────────────────────────────────────────────
   types/api.ts – Shared TypeScript types for the SecureRetire API
   ────────────────────────────────────────────────────────────── */

// ── Auth ─────────────────────────────────────────────────────
export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  role?: "user" | "admin";
}

export interface AuthResponse {
  access_token: string;
  refresh_token: string;
  user_id: number;
  role: string;
}

export interface RegisterResponse {
  message: string;
  user_id: number;
  email: string;
  role: string;
}

// ── User Profile ─────────────────────────────────────────────
export interface UserProfile {
  user_id: number;
  email: string;
  role: string;
  age: number | null;
  income: number | null;
  expenses: number | null;
  savings: number | null;
  dependents: number | null;
  liabilities: number | null;
  health_data: string | null;
  created_at: string | null;
}

export interface ProfileUpdateRequest {
  age?: number;
  income?: number;
  expenses?: number;
  savings?: number;
  dependents?: number;
  liabilities?: number;
  health_data?: string;
}

// ── Risk Engine ──────────────────────────────────────────────
export interface RiskBreakdown {
  rule: string;
  points: number;
}

export interface RiskResult {
  risk_score: number;
  category: string;
  breakdown: RiskBreakdown[];
}

// ── Retirement Simulation ────────────────────────────────────
export interface ProjectionYear {
  year: number;
  corpus: number;
}

export interface RetirementResult {
  sustainability_score: number;
  years_lasted: number;
  projection: ProjectionYear[];
  insight: string;
}

export interface RetirementRequest {
  corpus: number;
  annual_withdrawal: number;
  inflation_rate?: number;
  return_rate?: number;
  stress_test?: boolean;
}

export interface LifeEventRequest extends RetirementRequest {
  life_event: "medical" | "job_loss";
}

// ── Fraud Engine ─────────────────────────────────────────────
export interface FraudTrigger {
  trigger: string;
  active: boolean;
  description: string;
}

export interface FraudResult {
  fraud_score: number;
  level: "low" | "medium" | "high";
  triggers: FraudTrigger[];
}

// ── Audit Log ────────────────────────────────────────────────
export interface AuditEntry {
  id: number;
  user_id: number;
  risk_score: number | null;
  sustainability_score: number | null;
  fraud_score: number | null;
  event_type: string;
  timestamp: string;
}
