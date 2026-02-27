/* ──────────────────────────────────────────────────────────────
   components/dashboard/RiskDial.tsx – Animated Risk Score Gauge
   ────────────────────────────────────────────────────────────── */

import { useEffect, useState } from "react";

interface RiskDialProps {
  score: number;
  size?: number;
}

export default function RiskDial({ score, size = 280 }: RiskDialProps) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const easeOutQuart = 1 - Math.pow(1 - currentStep / steps, 4);
      setAnimatedScore(Math.round(score * easeOutQuart));
      setProgress(easeOutQuart * 100);

      if (currentStep >= steps) {
        clearInterval(timer);
        setAnimatedScore(score);
        setProgress(100);
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [score]);

  const getScoreColor = (s: number) => {
    if (s < 30) return "#00FF88";
    if (s < 50) return "#00D4FF";
    if (s < 70) return "#FFD60A";
    return "#FF2D55";
  };

  const getScoreLabel = (s: number) => {
    if (s < 30) return "LOW RISK";
    if (s < 50) return "MODERATE";
    if (s < 70) return "ELEVATED";
    return "HIGH RISK";
  };

  const scoreColor = getScoreColor(score);
  const center = size / 2;
  const radius = (size - 40) / 2;
  const strokeWidth = 12;
  const circumference = 2 * Math.PI * radius;
  const arcLength = circumference * 0.75;
  const strokeDashoffset = arcLength - (arcLength * progress) / 100;

  // Calculate needle angle (starts at -135deg, ends at 135deg = 270deg range)
  const needleAngle = -135 + (animatedScore / 100) * 270;

  const breakdown = [
    { label: "AGE FACTOR", value: 15, positive: true },
    { label: "SAVINGS RATE", value: 20, positive: true },
    { label: "LOAN BURDEN", value: -10, positive: false },
    { label: "DEPENDENTS", value: -8, positive: false },
  ];

  return (
    <div className="flex flex-col items-center">
      {/* Gauge Container */}
      <div className="relative" style={{ width: size, height: size * 0.75 }}>
        {/* Radar pulse rings */}
        <div className="absolute inset-0 flex items-end justify-center pb-4">
          <div className="radar-pulse absolute w-64 h-64 rounded-full border border-blue-200/30" />
          <div className="radar-pulse absolute w-64 h-64 rounded-full border border-blue-200/20" style={{ animationDelay: "1s" }} />
        </div>

        <svg width={size} height={size * 0.75} className="relative z-10">
          {/* Background Arc */}
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke="#1E3A5F"
            strokeWidth={strokeWidth}
            strokeDasharray={arcLength}
            strokeDashoffset={circumference - arcLength}
            transform={`rotate(-135 ${center} ${center})`}
          />

          {/* Progress Arc with Gradient */}
          <defs>
            <linearGradient id="riskGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00FF88" />
              <stop offset="50%" stopColor="#FFD60A" />
              <stop offset="100%" stopColor="#FF2D55" />
            </linearGradient>
          </defs>

          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke="url(#riskGradient)"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={arcLength}
            strokeDashoffset={strokeDashoffset}
            transform={`rotate(-135 ${center} ${center})`}
            className="progress-ring-circle"
          />

          {/* Needle */}
          <g transform={`rotate(${needleAngle} ${center} ${center})`}>
            <line
              x1={center}
              y1={center}
              x2={center}
              y2={center - radius + 20}
              stroke={scoreColor}
              strokeWidth={3}
              strokeLinecap="round"
            />
            <circle cx={center} cy={center} r={8} fill={scoreColor} />
          </g>

          {/* Center Text */}
          <text
            x={center}
            y={center + 5}
            textAnchor="middle"
            className="font-bold"
            fill={scoreColor}
            fontSize="48"
          >
            {animatedScore}
          </text>
          <text
            x={center}
            y={center + 30}
            textAnchor="middle"
            className="font-medium text-sm"
            fill="#5A8FAA"
            fontSize="10"
          >
            {getScoreLabel(animatedScore)}
          </text>
        </svg>
      </div>

      {/* Breakdown */}
      <div className="w-full mt-4 space-y-2">
        {breakdown.map((item) => (
          <div key={item.label} className="flex items-center gap-3">
            <span className="font-medium text-sm text-xs text-[#5A8FAA] w-28">{item.label}</span>
            <span className={`font-medium text-sm text-xs ${item.positive ? "text-emerald-500" : "text-[#FF6B35]"}`}>
              {item.positive ? "+" : ""}{item.value}
            </span>
            <div className="flex-1 flex gap-0.5">
              {Array.from({ length: 10 }).map((_, i) => (
                <div
                  key={i}
                  className={`h-2 flex-1 rounded-sm ${
                    i < Math.abs(item.value) / 3
                      ? item.positive
                        ? "bg-[#00FF88]"
                        : "bg-[#FF6B35]"
                      : "bg-[#1E3A5F]"
                  }`}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
