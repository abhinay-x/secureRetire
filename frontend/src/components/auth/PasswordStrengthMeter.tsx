import React from "react";
import { Shield, ShieldAlert, ShieldCheck } from "lucide-react";

interface PasswordStrengthMeterProps {
  password: string;
}

export default function PasswordStrengthMeter({ password }: PasswordStrengthMeterProps) {
  const getStrength = (pass: string) => {
    let strength = 0;
    if (pass.length === 0) return 0;
    if (pass.length >= 8) strength++;
    if (/[A-Z]/.test(pass)) strength++;
    if (/[0-9]/.test(pass)) strength++;
    if (/[^A-Za-z0-9]/.test(pass)) strength++;
    return strength;
  };

  const strength = getStrength(password);

  const config = [
    { label: "Critical", color: "bg-rose-500", icon: ShieldAlert, text: "text-rose-500" },
    { label: "Weak", color: "bg-amber-500", icon: ShieldAlert, text: "text-amber-500" },
    { label: "Medium", color: "bg-blue-500", icon: Shield, text: "text-blue-500" },
    { label: "Strong", color: "bg-emerald-500", icon: ShieldCheck, text: "text-emerald-500" },
  ];

  if (password.length === 0) return null;

  const current = config[Math.min(strength - 1, 3)];

  return (
    <div className="space-y-3 mt-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
           <current.icon className={`w-4 h-4 ${current.text}`} />
           <span className={`text-[10px] font-bold uppercase tracking-widest ${current.text}`}>
             {current.label} Entropy
           </span>
        </div>
        <span className="text-[10px] font-mono text-slate-500">
           LEVEL {strength}/4
        </span>
      </div>
      
      <div className="flex gap-2">
        {[1, 2, 3, 4].map((level) => (
          <div
            key={level}
            className={`h-1 flex-1 rounded-full transition-all duration-500 ${
              strength >= level ? current.color : "bg-white/5"
            }`}
          />
        ))}
      </div>
      
      <p className="text-[10px] text-slate-500 leading-relaxed">
        {strength < 3 
          ? "Recommendation: Use a mix of uppercase, numbers, and symbols to elevate your security score."
          : "System Validation: Your password meets high-entropy requirements for financial data protection."}
      </p>
    </div>
  );
}
