/* ──────────────────────────────────────────────────────────────
   components/dashboard/KPICard.tsx – KPI Card Component
   ────────────────────────────────────────────────────────────── */

import { useEffect, useState, useRef } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface KPICardProps {
  title: string;
  value: string | number;
  suffix?: string;
  icon: LucideIcon;
  color: "cyan" | "orange" | "green" | "red";
  delay?: number;
  numeric?: boolean;
}

export default function KPICard({ title, value, suffix = "", icon: Icon, color, delay = 0, numeric = false }: KPICardProps) {
  const [displayValue, setDisplayValue] = useState(numeric ? 0 : value);
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const colorMap = {
    cyan: { bg: "bg-blue-50", text: "text-blue-600", border: "border-blue-100", dot: "bg-blue-500" },
    orange: { bg: "bg-amber-50", text: "text-amber-600", border: "border-amber-100", dot: "bg-amber-500" },
    green: { bg: "bg-emerald-50", text: "text-emerald-600", border: "border-emerald-100", dot: "bg-emerald-500" },
    red: { bg: "bg-rose-50", text: "text-rose-600", border: "border-rose-100", dot: "bg-rose-500" },
  };

  const theme = colorMap[color];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, [delay]);

  useEffect(() => {
    if (!isVisible || !numeric) return;

    const targetValue = typeof value === "string" ? parseInt(value.replace(/\D/g, "")) : value;
    if (isNaN(targetValue)) {
      setDisplayValue(value);
      return;
    }

    const duration = 1500;
    const steps = 30;
    const stepDuration = duration / steps;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const easeOutQuart = 1 - Math.pow(1 - currentStep / steps, 4);
      setDisplayValue(Math.round(targetValue * easeOutQuart));

      if (currentStep >= steps) {
        clearInterval(timer);
        setDisplayValue(targetValue);
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [isVisible, value, numeric]);

  const formatValue = () => {
    if (!numeric) return value;
    const val = displayValue as number;
    if (val >= 1000000) return `₹${(val / 100000).toFixed(1)}L`; // Fixed to Lakhs if > 10L
    if (val >= 100000) return `₹${(val / 100000).toFixed(1)}L`;
    if (val >= 1000) return `₹${(val / 1000).toFixed(0)}K`;
    return val.toString();
  };

  return (
    <div
      ref={cardRef}
      className={cn(
        "bg-white p-6 rounded-[1.8rem] border border-slate-200 shadow-sm transition-all duration-700 group hover:shadow-xl hover:shadow-slate-200/50 hover:-translate-y-1",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      )}
    >
      <div className="flex items-center justify-between mb-5">
        <div className={cn("p-2.5 rounded-xl transition-all group-hover:scale-110", theme.bg, theme.text)}>
          <Icon className="w-5 h-5" />
        </div>
        <div className={cn("w-2 h-2 rounded-full animate-pulse", theme.dot)} />
      </div>
      <div className="flex items-baseline gap-1 overflow-hidden">
        <span className={cn("text-3xl font-black font-heading tracking-tight", theme.text)}>
          {formatValue()}
        </span>
        <span className="text-slate-400 font-bold text-xs uppercase">{suffix}</span>
      </div>
      <p className="font-bold text-[11px] text-slate-400 uppercase tracking-widest mt-1.5 opacity-80">
        {title}
      </p>
    </div>
  );
}
