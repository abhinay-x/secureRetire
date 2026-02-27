import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ShieldCheck, Menu, X, ArrowRight } from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import { motion, AnimatePresence } from "framer-motion";

export default function PublicNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isAuthenticated, hasCompletedQuiz } = useAuthStore();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/80 backdrop-blur-md border-b border-slate-200 py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform">
             <ShieldCheck className="w-5 h-5" />
          </div>
          <span className="text-xl font-black tracking-tight text-slate-900">
            Secure<span className="text-blue-600">Retire</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          <a href="/#features" className="text-sm font-bold text-slate-600 hover:text-blue-600 transition-colors">Features</a>
          <a href="/#security" className="text-sm font-bold text-slate-600 hover:text-blue-600 transition-colors">Security</a>
          
          <div className="h-4 w-px bg-slate-200 mx-2" />
          
          {isAuthenticated ? (
            <Link 
              to={hasCompletedQuiz ? "/dashboard" : "/quiz"}
              className="bg-slate-900 hover:bg-black text-white text-sm font-bold px-5 py-2.5 rounded-xl transition-all flex items-center gap-2 group"
            >
              Dashboard
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          ) : (
            <div className="flex items-center gap-6">
              <Link to="/login" className="text-sm font-bold text-slate-600 hover:text-blue-600 transition-colors">
                SIGN IN
              </Link>
              <Link 
                to="/register"
                className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold px-6 py-2.5 rounded-xl transition-all shadow-lg shadow-blue-500/20"
              >
                GET STARTED
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-slate-900" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-b border-slate-200 p-6 md:hidden flex flex-col gap-6 shadow-2xl"
          >
            <a href="/#features" onClick={() => setIsOpen(false)} className="text-lg font-bold text-slate-600">Features</a>
            <a href="/#security" onClick={() => setIsOpen(false)} className="text-lg font-bold text-slate-600">Security</a>
            
            <div className="h-px bg-slate-100" />
            
            {isAuthenticated ? (
              <Link 
                to={hasCompletedQuiz ? "/dashboard" : "/quiz"}
                className="bg-blue-600 text-white text-center py-4 rounded-2xl font-bold"
                onClick={() => setIsOpen(false)}
              >
                DASHBOARD
              </Link>
            ) : (
              <div className="flex flex-col gap-4">
                <Link 
                  to="/login" 
                  className="bg-slate-50 text-slate-900 text-center py-4 rounded-2xl font-bold border border-slate-200"
                  onClick={() => setIsOpen(false)}
                >
                  SIGN IN
                </Link>
                <Link 
                  to="/register"
                  className="bg-blue-600 text-white text-center py-4 rounded-2xl font-bold shadow-lg shadow-blue-500/20"
                  onClick={() => setIsOpen(false)}
                >
                  GET STARTED
                </Link>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
