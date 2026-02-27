/* ──────────────────────────────────────────────────────────────
   pages/Fraud.tsx – Fraud Vulnerability Analysis
   ────────────────────────────────────────────────────────────── */

import { useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/store/authStore";
import { useSimulationStore } from "@/store/simulationStore";
import Sidebar from "@/components/layout/Sidebar";
import TopNav from "@/components/layout/TopNav";
import {
  Shield,
  Lock,
  MapPin,
  Smartphone,
  Clock,
  CreditCard,
  AlertTriangle,
  Check,
  X,
  AlertCircle,
} from "lucide-react";

const securityChecks = [
  {
    id: "password",
    title: "Password Strength",
    icon: Lock,
    status: "strong",
    detail: "Entropy: 72 bits",
    color: "#00FF88",
  },
  {
    id: "location",
    title: "Login Location",
    icon: MapPin,
    status: "anomaly",
    detail: "New city detected",
    color: "#FFD700",
  },
  {
    id: "device",
    title: "Device Fingerprint",
    icon: Smartphone,
    status: "verified",
    detail: "Trusted device",
    color: "#00FF88",
  },
  {
    id: "session",
    title: "Session Duration",
    icon: Clock,
    status: "normal",
    detail: "22 mins avg",
    color: "#00FF88",
  },
  {
    id: "transaction",
    title: "Transaction Volume",
    icon: CreditCard,
    status: "normal",
    detail: "Within pattern",
    color: "#00FF88",
  },
  {
    id: "2fa",
    title: "2FA Status",
    icon: Lock,
    status: "disabled",
    detail: "Action required",
    color: "#FF2D55",
  },
];

export default function Fraud() {
  const navigate = useNavigate();
  const { isAuthenticated, hasCompletedQuiz } = useAuthStore();
  const { fraudScore, fraudLevel, fetchFraudScore } = useSimulationStore();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    if (!hasCompletedQuiz) {
      navigate("/quiz");
      return;
    }
    fetchFraudScore();
  }, [isAuthenticated, hasCompletedQuiz, navigate, fetchFraudScore]);

  const getRiskLabel = () => {
    if (fraudLevel === "low") return "LOW VULNERABILITY";
    if (fraudLevel === "medium") return "MODERATE VULNERABILITY";
    return "HIGH VULNERABILITY";
  };

  const getRiskColor = () => {
    if (fraudLevel === "low") return "#00FF88";
    if (fraudLevel === "medium") return "#FFD700";
    return "#FF2D55";
  };

  const getStatusIcon = (status: string) => {
    if (status === "strong" || status === "verified" || status === "normal") {
      return <Check className="w-4 h-4 text-emerald-500" />;
    }
    if (status === "anomaly" || status === "disabled") {
      return <X className="w-4 h-4 text-red-500" />;
    }
    return <AlertCircle className="w-4 h-4 text-yellow-500" />;
  };

  const getStatusBadge = (status: string) => {
    const labels: Record<string, string> = {
      strong: "STRONG",
      verified: "VERIFIED",
      normal: "NORMAL",
      anomaly: "ANOMALY",
      disabled: "DISABLED",
    };

    const colors: Record<string, string> = {
      strong: "text-emerald-500",
      verified: "text-emerald-500",
      normal: "text-emerald-500",
      anomaly: "text-yellow-500",
      disabled: "text-red-500",
    };

    return <span className={`font-medium text-sm text-xs font-bold ${colors[status]}`}>{labels[status]}</span>;
  };

  if (!isAuthenticated || !hasCompletedQuiz) {
    return null;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar />

      <div className="flex-1 flex flex-col ml-[240px]">
        <TopNav />

        <main className="flex-1 p-6 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Header */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-3 mb-4">
                <div className="w-16 h-16 rounded-full border-2 border-blue-200 flex items-center justify-center ">
                  <Shield className="w-8 h-8 text-blue-600" />
                </div>
                <h1 className="font-semibold text-3xl text-blue-600 tracking-wider">
                  FRAUD VULNERABILITY ANALYSIS
                </h1>
              </div>
              <p className=" text-slate-500 text-sm">
                Real-time security assessment and threat detection
              </p>
            </div>

            {/* Main Score */}
            <div className="flex justify-center mb-8">
              <div className="bg-white border border-slate-200 shadow-sm rounded-xl p-8 text-center">
                <p className="font-semibold text-xs text-slate-500 uppercase tracking-wider mb-2">
                  Vulnerability Score
                </p>
                <div className="font-bold text-7xl" style={{ color: getRiskColor() }}>
                  {fraudScore} <span className="text-3xl">/ 100</span>
                </div>
                <p className="font-semibold text-lg mt-2" style={{ color: getRiskColor() }}>
                  {getRiskLabel()}
                </p>
                <div className="mt-4 w-64 mx-auto h-2 bg-blue-50 rounded-full overflow-hidden">
                  <div 
                    className="h-full transition-all duration-1000"
                    style={{ 
                      width: `${fraudScore}%`,
                      backgroundColor: getRiskColor()
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Security Check Categories */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {securityChecks.map((check, index) => {
                const Icon = check.icon;
                return (
                  <motion.div
                    key={check.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white border border-slate-200 shadow-sm rounded-xl p-4 border-l-2"
                    style={{ borderLeftColor: check.color }}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center"
                        style={{ backgroundColor: `${check.color}15` }}
                      >
                        <Icon className="w-5 h-5" style={{ color: check.color }} />
                      </div>
                      {getStatusIcon(check.status)}
                    </div>
                    <h3 className="font-semibold text-sm text-slate-900">{check.title}</h3>
                    <div className="flex items-center justify-between mt-2">
                      {getStatusBadge(check.status)}
                      <span className="font-medium text-sm text-xs text-slate-500">{check.detail}</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* 2FA CTA */}
            <div className="bg-white border border-slate-200 shadow-sm rounded-xl p-6 text-center border border-[rgba(255,149,0,0.3)]">
              <AlertTriangle className="w-8 h-8 text-amber-500 mx-auto mb-3" />
              <h3 className="font-semibold text-lg text-amber-500 mb-2">
                SECURITY RECOMMENDATION
              </h3>
              <p className=" text-slate-500 text-sm mb-4">
                Enable 2-Factor Authentication to reduce fraud risk by 65%
              </p>
              <button className="bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors px-8 py-3 rounded-lg hover:shadow-[0_0_25px_rgba(0,212,255,0.5)] transition-all">
                ENABLE TWO-FACTOR AUTHENTICATION →
              </button>
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
}
