import React, { ReactNode } from "react";
import { Shield, Lock, Activity, Zap, Globe, Cpu, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

interface AuthLayoutProps {
    children: ReactNode;
    title: string;
    subtitle: string;
}

export default function AuthLayout({ children, title, subtitle }: AuthLayoutProps) {
    return (
        <div className="min-h-screen flex bg-slate-50 text-slate-900 selection:bg-blue-100 font-sans">
            {/* ── Left Side: Aesthetic Feature Panel ── */}
            <div className="hidden lg:flex w-[40%] relative bg-white flex-col justify-between p-16 overflow-hidden border-r border-slate-200">
                {/* Decorative Background Patterns */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-50 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-emerald-50 blur-[100px] rounded-full translate-y-1/2 -translate-x-1/2" />

                <div className="relative z-10 flex items-center gap-2 mb-16">
                    <Link to="/" className="flex items-center gap-2 font-bold text-xl group">
                        <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
                            <Shield className="w-5 h-5" />
                        </div>
                        <span>SecureRetire</span>
                    </Link>
                </div>

                <div className="relative z-10 space-y-12">
                    <div className="space-y-4">
                        <h2 className="text-4xl font-black text-slate-900 leading-[1.1]">
                            Protecting your <br />
                            <span className="text-blue-600">financial legacy.</span>
                        </h2>
                        <p className="text-slate-500 text-lg leading-relaxed max-w-sm">
                            Advanced AI protocols meet military-grade security to ensure your
                            retirement remains yours.
                        </p>
                    </div>

                    <div className="space-y-8">
                        <FeatureItem
                            icon={Lock}
                            title="Identity Guard"
                            desc="Multi-factor behavioral analysis for session security."
                            color="text-blue-600"
                            bg="bg-blue-50"
                        />
                        <FeatureItem
                            icon={Activity}
                            title="Risk Engine"
                            desc="Real-time scanning for anomalous transaction patterns."
                            color="text-emerald-600"
                            bg="bg-emerald-50"
                        />
                        <FeatureItem
                            icon={Zap}
                            title="Predictive AI"
                            desc="High-fidelity Monte Carlo retirement modeling."
                            color="text-amber-600"
                            bg="bg-amber-50"
                        />
                    </div>
                </div>

                <div className="relative z-10">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 text-[11px] font-bold text-slate-500 uppercase tracking-widest border border-slate-200">
                        <span className="w-2 h-2 rounded-full bg-emerald-500" />
                        Protocol v.4 Active
                    </div>
                </div>
            </div>

            {/* ── Right Side: Clean Auth Form ── */}
            <div className="w-full lg:w-[60%] flex items-center justify-center p-8 sm:p-12 md:p-24 bg-[#F8FAFC]">
                <div className="w-full max-w-md space-y-8">
                    <div className="text-center lg:text-left space-y-2">
                        <motion.h2
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-3xl font-black tracking-tight text-slate-900 font-heading"
                        >
                            {title}
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-slate-500 font-medium"
                        >
                            {subtitle}
                        </motion.p>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="bg-white p-8 sm:p-10 rounded-[2.5rem] shadow-2xl shadow-slate-200/50 border border-slate-200"
                    >
                        {children}
                    </motion.div>

                    <div className="text-center">
                        <p className="text-slate-400 text-[10px] font-bold tracking-[0.2em] uppercase">
                            Authorized Secure Terminal Access Required
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

function FeatureItem({ icon: Icon, title, desc, color, bg }: any) {
    return (
        <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex gap-4"
        >
            <div className={`mt-1 w-10 h-10 rounded-xl ${bg} ${color} flex items-center justify-center shrink-0`}>
                <Icon className="w-5 h-5" />
            </div>
            <div>
                <h4 className="font-bold text-slate-900 text-sm uppercase tracking-wide">{title}</h4>
                <p className="text-slate-500 text-xs leading-relaxed mt-1">
                    {desc}
                </p>
            </div>
        </motion.div>
    );
}
