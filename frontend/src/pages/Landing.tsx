import {
  ShieldCheck,
  LineChart,
  Sparkles,
  Lock,
  ArrowRight,
  Play,
  CheckCircle2,
  Wallet,
  Target,
  ScanEye,
  AlertTriangle,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useAuthStore } from "@/store/authStore";
import { motion } from "framer-motion";

const problems = [
  { title: "Financial Confusion", text: "Complexity often leads to planning paralysis. Our AI simplifies the math." },
  { title: "Inflation Reality", text: "Static savings lose value. We simulate dynamic market realities." },
  { title: "Hidden Risks", text: "Overspending & fraud go unnoticed until it's too late." },
];

const features = [
  "Risk Score Intelligence",
  "Sustainability Prediction",
  "Life Event Simulator",
  "Fraud Vulnerability Index",
  "Overspending Detection",
  "SIP Suggestions",
  "Beginner Learning Mode",
  "Audit Trail Transparency",
];

export default function Landing() {
  const { isAuthenticated, hasCompletedQuiz } = useAuthStore();
  
  return (
    <div className="landing bg-[#F8FAFC] text-slate-900 min-h-screen selection:bg-blue-100">
      {/* ── Background Gradients ── */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-100/50 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-emerald-50/50 blur-[120px] rounded-full" />
      </div>

      {/* ── Desktop Navbar ── */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/70 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-bold text-xl text-slate-900">
            <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/20">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <span>SecureRetire</span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
            <a href="#features" className="hover:text-blue-600 transition-colors">Features</a>
            <a href="#how" className="hover:text-blue-600 transition-colors">How it Works</a>
            <a href="#security" className="hover:text-blue-600 transition-colors">Security</a>
          </nav>
          
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <Link
                to={hasCompletedQuiz ? "/dashboard" : "/quiz"}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-slate-900 hover:bg-slate-800 shadow-lg shadow-slate-900/10 transition-all"
              >
                Go to Dashboard
                <ArrowRight className="w-4 h-4" />
              </Link>
            ) : (
              <>
                <Link to="/login" className="text-sm font-bold text-slate-600 hover:text-slate-900">
                  Login
                </Link>
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-600/20 transition-all active:scale-95"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* ── Hero Section ── */}
      <section className="relative pt-20 pb-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-[11px] font-bold tracking-wider uppercase mb-6">
               <Sparkles className="w-3.5 h-3.5" />
               AI-Powered Retirement Protocol
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-[1.1] mb-8">
              Retire with <br />
              <span className="text-blue-600">Absolute Certainty.</span>
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed mb-10 max-w-lg">
              The first retirement platform that combines Monte Carlo simulations 
              with real-time fraud detection and behavioral risk scoring.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4">
               <Link to="/register" className="w-full sm:w-auto px-8 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 shadow-xl shadow-blue-500/20 transition-all text-center">
                  Start Your Assessment
               </Link>
               <button className="w-full sm:w-auto px-8 py-4 bg-white text-slate-900 font-bold rounded-2xl border border-slate-200 hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
                  <Play className="w-4 h-4 fill-slate-900" />
                  See Protocol in Action
               </button>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl shadow-blue-900/10 border-8 border-white">
              <img 
                src="https://images.unsplash.com/photo-1551288049-bbda3865cbb7?q=80&w=2070&auto=format&fit=crop" 
                alt="Dashboard Preview" 
                className="w-full"
              />
            </div>
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-emerald-100 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-soft-float" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-blue-100 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-soft-float" style={{ animationDelay: '2s' }} />
          </motion.div>
        </div>
      </section>

      {/* ── Problem Section ── */}
      <section id="features" className="py-24 bg-white/50 border-y border-slate-200 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">Why SecureRetire?</h2>
            <p className="text-slate-500 text-lg">Traditional tools ignore the modern risks of digital finance.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {problems.map((prob, i) => (
              <div key={i} className="glass-card p-10 group">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 mb-6 group-hover:scale-110 transition-transform">
                  <ScanEye className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{prob.title}</h3>
                <p className="text-slate-600 leading-relaxed">{prob.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features List ── */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
           <div>
              <h2 className="text-4xl font-black text-slate-900 mb-8 leading-tight">
                Enterprise-Grade <br />
                <span className="text-blue-600">Intelligence.</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                 {features.map((feat, i) => (
                   <div key={i} className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-blue-600" />
                      <span className="font-semibold text-slate-700">{feat}</span>
                   </div>
                 ))}
              </div>
           </div>
           
           <div className="bg-slate-900 rounded-[2.5rem] p-8 md:p-12 text-white relative h-full flex flex-col justify-center overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/20 blur-[100px] rounded-full" />
              <ShieldCheck className="w-16 h-16 text-blue-400 mb-8" />
              <h3 className="text-3xl font-bold mb-6">Zero-Knowledge <br /> Privacy Protocol</h3>
              <p className="text-slate-400 leading-relaxed mb-8">
                Your data is yours. We use advanced encryption to ensure your 
                financial simulations remain private and secured by industry-leading 
                cybersecurity standards.
              </p>
              <div className="flex items-center gap-4">
                 <div className="flex -space-x-2">
                   {[1,2,3].map(i => (
                     <div key={i} className="w-10 h-10 rounded-full border-2 border-slate-900 bg-slate-800" />
                   ))}
                 </div>
                 <span className="text-sm font-semibold text-slate-400">Trusted by 2,000+ early adopters</span>
              </div>
           </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-white border-t border-slate-200 py-20 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-12">
          <div className="max-w-xs">
            <div className="flex items-center gap-2 font-bold text-xl text-slate-900 mb-6">
              <ShieldCheck className="w-6 h-6 text-blue-600" />
              <span>SecureRetire</span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed">
              Protecting the financial legacy of the digital generation through 
              AI and behavioral intelligence.
            </p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
            <div>
              <h4 className="font-bold text-slate-900 mb-6">Product</h4>
              <ul className="space-y-4 text-sm text-slate-500">
                <li><a href="#" className="hover:text-blue-600">Simulations</a></li>
                <li><a href="#" className="hover:text-blue-600">Fraud Detection</a></li>
                <li><a href="#" className="hover:text-blue-600">Security</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 mb-6">Company</h4>
              <ul className="space-y-4 text-sm text-slate-500">
                <li><a href="#" className="hover:text-blue-600">About Us</a></li>
                <li><a href="#" className="hover:text-blue-600">Privacy</a></li>
                <li><a href="#" className="hover:text-blue-600">Contact</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-400 text-[11px] font-bold uppercase tracking-widest">
           <div>&copy; 2026 SECURERETIRE PLATFORM</div>
           <div className="flex gap-8">
              <span>GDPR COMPLIANT</span>
              <span>AES-256 ENCRYPTED</span>
           </div>
        </div>
      </footer>
    </div>
  );
}
