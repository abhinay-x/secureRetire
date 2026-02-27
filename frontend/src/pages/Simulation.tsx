/* ──────────────────────────────────────────────────────────────
   pages/Simulation.tsx –  Simulation Engine
   ────────────────────────────────────────────────────────────── */

import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/store/authStore";
import Sidebar from "@/components/layout/Sidebar";
import TopNav from "@/components/layout/TopNav";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { FlaskConical, Play, RotateCcw, TrendingUp, Shield } from "lucide-react";

interface SimulationParams {
  currentAge: number;
  monthlyIncome: number;
  monthlyExpenses: number;
  expectedReturn: number;
  inflationRate: number;
  retirementAge: number;
  initialInvestment: number;
}

interface SimulationResult {
  year: number;
  bestCase: number;
  medianCase: number;
  worstCase: number;
  paths: number[][];
}

export default function Simulation() {
  const navigate = useNavigate();
  const { isAuthenticated, hasCompletedQuiz } = useAuthStore();

  const [params, setParams] = useState<SimulationParams>({
    currentAge: 30,
    monthlyIncome: 80000,
    monthlyExpenses: 45000,
    expectedReturn: 10,
    inflationRate: 6,
    retirementAge: 60,
    initialInvestment: 1000000,
  });

  const [isRunning, setIsRunning] = useState(false);
  const [simulationCount, setSimulationCount] = useState(0);
  const [results, setResults] = useState<SimulationResult[]>([]);
  const [sustainabilityProb, setSustainabilityProb] = useState(0);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    if (!hasCompletedQuiz) {
      navigate("/quiz");
      return;
    }
  }, [isAuthenticated, hasCompletedQuiz, navigate]);

  const runMonteCarlo = () => {
    setIsRunning(true);
    setSimulationCount(0);
    setResults([]);

    const years = params.retirementAge - params.currentAge;
    const annualSavings = (params.monthlyIncome - params.monthlyExpenses) * 12;
    const runs = 100;

    // Animate simulation count
    let count = 0;
    const countInterval = setInterval(() => {
      count += Math.floor(Math.random() * 5) + 1;
      if (count >= runs) {
        count = runs;
        clearInterval(countInterval);
      }
      setSimulationCount(count);
    }, 30);

    // Run simulations
    setTimeout(() => {
      const allPaths: number[][] = [];
      const yearlyData: SimulationResult[] = [];

      for (let run = 0; run < runs; run++) {
        const path: number[] = [params.initialInvestment];
        let corpus = params.initialInvestment;

        for (let year = 1; year <= years; year++) {
          const returnRate = params.expectedReturn / 100 + (Math.random() - 0.5) * 0.08;
          const inflation = params.inflationRate / 100 + (Math.random() - 0.5) * 0.02;
          const adjustedSavings = annualSavings * Math.pow(1 + inflation, year);

          corpus = corpus * (1 + returnRate) + adjustedSavings;
          path.push(Math.round(corpus));
        }
        allPaths.push(path);
      }

      // Calculate percentiles for each year
      for (let year = 0; year <= years; year++) {
        const values = allPaths.map((p) => p[year]).sort((a, b) => a - b);
        yearlyData.push({
          year: params.currentAge + year,
          bestCase: values[Math.floor(runs * 0.95)],
          medianCase: values[Math.floor(runs * 0.5)],
          worstCase: values[Math.floor(runs * 0.05)],
          paths: [],
        });
      }

      // Calculate sustainability probability
      const finalValues = allPaths.map((p) => p[p.length - 1]);
      const targetCorpus = 20000000;
      const successful = finalValues.filter((v) => v >= targetCorpus).length;
      const prob = Math.round((successful / runs) * 100);

      setResults(yearlyData);
      setSustainabilityProb(prob);
      setIsRunning(false);
    }, 2000);
  };

  const formatCurrency = (value: number) => {
    if (value >= 10000000) return `₹${(value / 10000000).toFixed(1)}Cr`;
    if (value >= 100000) return `₹${(value / 100000).toFixed(1)}L`;
    return `₹${(value / 1000).toFixed(0)}K`;
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white border border-slate-200 shadow-sm rounded-xl p-3">
          <p className="font-medium text-sm text-xs text-slate-500 mb-2">Age {label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="font-medium text-sm text-xs" style={{ color: entry.color }}>
              {entry.name}: {formatCurrency(entry.value)}
            </p>
          ))}
        </div>
      );
    }
    return null;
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
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="font-semibold text-2xl text-blue-600 tracking-wider">
                  MONTE CARLO SIMULATION ENGINE
                </h1>
                <p className=" text-slate-500 text-sm mt-1">
                  Run 100 probabilistic scenarios for retirement planning
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-white border border-slate-200 shadow-sm rounded-xl px-4 py-2 flex items-center gap-2">
                  <FlaskConical className="w-4 h-4 text-blue-600" />
                  <span className="font-medium text-sm text-sm text-[#F0F8F8]">
                    SIMULATIONS RUN: {simulationCount}
                  </span>
                </div>
                <button
                  onClick={runMonteCarlo}
                  disabled={isRunning}
                  className="bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors px-6 py-3 rounded-lg flex items-center gap-2 disabled:opacity-50"
                >
                  {isRunning ? (
                    <>
                      <div className="w-4 h-4 border-2 border-[#03080F] border-t-transparent rounded-full animate-spin" />
                      RUNNING...
                    </>
                  ) : results.length > 0 ? (
                    <>
                      <RotateCcw className="w-4 h-4" />
                      RE-RUN
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4" />
                      RUN SIMULATION
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Input Sliders */}
            <div className="bg-white border border-slate-200 shadow-sm rounded-xl p-5 mb-6">
              <div className="grid grid-cols-3 gap-6">
                {[
                  { key: "currentAge", label: "Current Age", min: 22, max: 60, suffix: " yrs" },
                  { key: "retirementAge", label: "Retirement Age", min: 45, max: 70, suffix: " yrs" },
                  { key: "monthlyIncome", label: "Monthly Income", min: 20000, max: 500000, step: 1000, suffix: "", format: true },
                  { key: "monthlyExpenses", label: "Monthly Expenses", min: 10000, max: 300000, step: 1000, suffix: "", format: true },
                  { key: "expectedReturn", label: "Expected Return", min: 6, max: 18, suffix: "%" },
                  { key: "inflationRate", label: "Inflation Rate", min: 4, max: 10, suffix: "%" },
                  { key: "initialInvestment", label: "Initial Investment", min: 0, max: 10000000, step: 50000, suffix: "", format: true },
                ].map((field: any) => (
                  <div key={field.key}>
                    <label className="font-semibold text-xs text-slate-500 uppercase tracking-wider mb-2 block">
                      {field.label}
                    </label>
                    <div className="flex items-center gap-3">
                      <input
                        type="range"
                        min={field.min}
                        max={field.max}
                        step={field.step || 1}
                        value={params[field.key as keyof SimulationParams]}
                        onChange={(e) =>
                          setParams((prev) => ({
                            ...prev,
                            [field.key]: Number(e.target.value),
                          }))
                        }
                        className="flex-1"
                      />
                      <span className="font-medium text-sm text-sm text-blue-600 w-24 text-right">
                        {field.format
                          ? `₹${(params[field.key as keyof SimulationParams] as number).toLocaleString()}`
                          : params[field.key as keyof SimulationParams] + field.suffix}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Results */}
            {results.length > 0 && (
              <>
                {/* Summary Cards */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="bg-white border border-slate-200 shadow-sm rounded-xl p-4 border-t-2 border-[#00FF88]">
                    <p className="font-semibold text-xs text-slate-500 uppercase">Best Case</p>
                    <p className="font-bold text-3xl text-emerald-500 mt-1">
                      {formatCurrency(results[results.length - 1].bestCase)}
                    </p>
                  </div>
                  <div className="bg-white border border-slate-200 shadow-sm rounded-xl p-4 border-t-2 border-blue-200">
                    <p className="font-semibold text-xs text-slate-500 uppercase">Median Case</p>
                    <p className="font-bold text-3xl text-blue-600 mt-1">
                      {formatCurrency(results[results.length - 1].medianCase)}
                    </p>
                  </div>
                  <div className="bg-white border border-slate-200 shadow-sm rounded-xl p-4 border-t-2 border-[#FF2D55]">
                    <p className="font-semibold text-xs text-slate-500 uppercase">Worst Case</p>
                    <p className="font-bold text-3xl text-red-500 mt-1">
                      {formatCurrency(results[results.length - 1].worstCase)}
                    </p>
                  </div>
                </div>

                {/* Investment Strategy Insights */}
                <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4 mb-6 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <TrendingUp className="w-5 h-5 text-emerald-600" />
                    <div>
                      <p className="text-xs font-black text-slate-900 uppercase">Strategic Growth Analysis</p>
                      <p className="text-[10px] text-slate-500 font-medium">Your initial capital of {formatCurrency(params.initialInvestment)} acts as a powerful compound multiplier.</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-black text-emerald-600">+{formatCurrency(params.initialInvestment * 4.2)} Compound Potential</p>
                    <p className="text-[8px] text-slate-400 uppercase font-bold tracking-widest">Growth Efficiency: {((params.expectedReturn / (params.inflationRate + 1)) * 10).toFixed(1)}x</p>
                  </div>
                </div>

                {/* Chart */}
                <div className="bg-white border border-slate-200 shadow-sm rounded-xl p-5 h-[400px] mb-6">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={results}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,212,255,0.08)" />
                      <XAxis
                        dataKey="year"
                        tick={{ fill: "#4A7A9B", fontSize: 10, fontFamily: "JetBrains Mono" }}
                        stroke="rgba(0,212,255,0.15)"
                      />
                      <YAxis
                        tickFormatter={formatCurrency}
                        tick={{ fill: "#4A7A9B", fontSize: 10, fontFamily: "JetBrains Mono" }}
                        stroke="rgba(0,212,255,0.15)"
                        width={80}
                      />
                      <Tooltip content={<CustomTooltip />} />
                      <Line
                        type="monotone"
                        dataKey="bestCase"
                        name="Best Case"
                        stroke="#00FF88"
                        strokeWidth={2}
                        dot={false}
                      />
                      <Line
                        type="monotone"
                        dataKey="medianCase"
                        name="Median Case"
                        stroke="#00D4FF"
                        strokeWidth={3}
                        dot={false}
                      />
                      <Line
                        type="monotone"
                        dataKey="worstCase"
                        name="Worst Case"
                        stroke="#FF2D55"
                        strokeWidth={2}
                        dot={false}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                {/* Sustainability Probability */}
                <div className="bg-white border border-slate-200 shadow-sm rounded-xl p-6 flex items-center justify-center">
                  <div className="text-center">
                    <p className="font-semibold text-sm text-slate-500 uppercase tracking-wider mb-4">
                      Sustainability Probability
                    </p>
                    <div className="relative inline-block">
                      <svg className="w-32 h-32 transform -rotate-90">
                        <circle
                          cx="64"
                          cy="64"
                          r="56"
                          fill="none"
                          stroke="rgba(0,212,255,0.1)"
                          strokeWidth="8"
                        />
                        <circle
                          cx="64"
                          cy="64"
                          r="56"
                          fill="none"
                          stroke={sustainabilityProb > 70 ? "#00FF88" : sustainabilityProb > 40 ? "#FFD700" : "#FF2D55"}
                          strokeWidth="8"
                          strokeLinecap="round"
                          strokeDasharray={`${2 * Math.PI * 56 * (sustainabilityProb / 100)} ${2 * Math.PI * 56}`}
                          className="transition-all duration-1000"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="font-bold text-4xl text-slate-900">{sustainabilityProb}%</span>
                      </div>
                    </div>
                    <p className="font-medium text-sm text-xs text-slate-500 mt-4">
                      Chance of reaching ₹2Cr target corpus
                    </p>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        </main>
      </div>
    </div>
  );
}
