/* ──────────────────────────────────────────────────────────────
   pages/Quiz.tsx – Financial Literacy Assessment Wizard
   ────────────────────────────────────────────────────────────── */

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore, type UserMode } from "@/store/authStore";
import { useSimulationStore } from "@/store/simulationStore";
import { Brain, ChevronRight, Check, Loader2, Sparkles, Target, TrendingUp, Shield } from "lucide-react";

interface Question {
  id: number;
  text: string;
  options: { value: string; label: string; score: number }[];
}

const questions: Question[] = [
  {
    id: 1,
    text: "What is your current employment status?",
    options: [
      { value: "salaried", label: "Salaried", score: 2 },
      { value: "self-employed", label: "Self-Employed", score: 2 },
      { value: "student", label: "Student", score: 1 },
      { value: "not-earning", label: "Not Earning", score: 0 },
    ],
  },
  {
    id: 2,
    text: "Do you currently invest?",
    options: [
      { value: "regularly", label: "Yes, regularly", score: 2 },
      { value: "occasionally", label: "Yes, occasionally", score: 1 },
      { value: "planning", label: "Planning to", score: 1 },
      { value: "not-yet", label: "Not yet", score: 0 },
    ],
  },
  {
    id: 3,
    text: "Do you track your monthly expenses?",
    options: [
      { value: "always", label: "Always", score: 2 },
      { value: "sometimes", label: "Sometimes", score: 1 },
      { value: "rarely", label: "Rarely", score: 0 },
      { value: "never", label: "Never", score: 0 },
    ],
  },
  {
    id: 4,
    text: "What does SIP stand for?",
    options: [
      { value: "correct", label: "Systematic Investment Plan", score: 2 },
      { value: "wrong1", label: "Savings Interest Protocol", score: 0 },
      { value: "wrong2", label: "Sequential Income Plan", score: 0 },
      { value: "wrong3", label: "None of the above", score: 0 },
    ],
  },
  {
    id: 5,
    text: "Have you planned for retirement?",
    options: [
      { value: "detailed", label: "Yes, detailed plan", score: 2 },
      { value: "basic", label: "Basic idea", score: 1 },
      { value: "not-really", label: "Not really", score: 0 },
      { value: "unaware", label: "What's retirement planning?", score: 0 },
    ],
  },
  {
    id: 6,
    text: "How do you handle OTP requests via phone calls?",
    options: [
      { value: "never", label: "Never share OTPs", score: 2 },
      { value: "verified", label: "Only if verified", score: 1 },
      { value: "rarely", label: "Sometimes share", score: 0 },
      { value: "unsure", label: "Not sure/Usually share", score: 0 },
    ],
  },
  {
    id: 7,
    text: "Do you verify links before providing data?",
    options: [
      { value: "always", label: "Always verify URLs", score: 2 },
      { value: "mostly", label: "Usually check", score: 1 },
      { value: "rarely", label: "Hardly check", score: 0 },
      { value: "trust", label: "Trust the sender", score: 0 },
    ],
  },
  {
    id: 8,
    text: "Awareness of Phishing/Scams?",
    options: [
      { value: "high", label: "Very aware", score: 2 },
      { value: "aware", label: "Somewhat aware", score: 1 },
      { value: "neutral", label: "Heard of it", score: 0 },
      { value: "low", label: "Not aware", score: 0 },
    ],
  },
];

export default function Quiz() {
  const navigate = useNavigate();
  const { setUserMode, completeQuiz, isAuthenticated, hasCompletedQuiz } = useAuthStore();
  const { loadDemoData } = useSimulationStore();

  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [modeResult, setModeResult] = useState<UserMode | null>(null);
  const [analysisProgress, setAnalysisProgress] = useState(0);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
    }
    if (hasCompletedQuiz) {
      navigate("/dashboard");
    }
  }, [isAuthenticated, hasCompletedQuiz, navigate]);

  const calculateTotalScore = () => {
    let total = 0;
    Object.entries(answers).forEach(([questionId, answerValue]) => {
      const question = questions.find((q) => q.id === Number(questionId));
      const option = question?.options.find((o) => o.value === answerValue);
      if (option) total += option.score;
    });
    return total;
  };

  const determineMode = (score: number): UserMode => {
    if (score <= 6) return "BEGINNER";
    if (score <= 10) return "INTERMEDIATE";
    return "PROFESSIONAL";
  };

  const handleAnswer = (value: string) => {
    setAnswers((prev) => ({ ...prev, [questions[currentStep].id]: value }));

    if (currentStep < questions.length - 1) {
      setTimeout(() => setCurrentStep((prev) => prev + 1), 300);
    } else {
      setIsAnalyzing(true);
      setAnalysisProgress(0);
      
      // Animate progress
      const progressInterval = setInterval(() => {
        setAnalysisProgress(prev => {
          if (prev >= 100) {
            clearInterval(progressInterval);
            return 100;
          }
          return Math.min(prev + Math.random() * 15, 100);
        });
      }, 200);

      setTimeout(() => {
        const totalScore = calculateTotalScore();
        const mode = determineMode(totalScore);
        setModeResult(mode);
        setUserMode(mode);
        loadDemoData();

        setTimeout(() => {
          completeQuiz();
          navigate("/dashboard");
        }, 2500);
      }, 3000);
    }
  };

  const progress = ((currentStep + 1) / questions.length) * 100;

  if (isAnalyzing) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-8 overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,212,255,0.05),transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,rgba(0,255,136,0.03),transparent_40%)]" />
        
        <div className="text-center max-w-lg relative z-10">
          {!modeResult ? (
            <>
              {/* Spinning Hexagon */}
              <div className="relative mb-12">
                <div className="w-32 h-32 mx-auto">
                  <svg viewBox="0 0 100 100" className="spinner-hex">
                    <polygon
                      points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5"
                      fill="none"
                      stroke="#00D4FF"
                      strokeWidth="1"
                      strokeOpacity="0.3"
                    />
                    <polygon
                      points="50,15 85,32.5 85,67.5 50,85 15,67.5 15,32.5"
                      fill="none"
                      stroke="#00D4FF"
                      strokeWidth="1"
                      strokeOpacity="0.5"
                    />
                    <polygon
                      points="50,25 75,37.5 75,62.5 50,75 25,62.5 25,37.5"
                      fill="none"
                      stroke="#00D4FF"
                      strokeWidth="1.5"
                      strokeOpacity="0.8"
                    />
                  </svg>
                </div>
                <div className="absolute inset-0 radar-pulse rounded-full border border-blue-200/20" />
              </div>

              <h2 className="font-semibold text-2xl font-bold text-blue-600 mb-4 tracking-wider">
                ANALYZING FINANCIAL PROFILE
              </h2>
              <p className=" text-slate-500 mb-8">
                Processing behavioral patterns and risk tolerance...
              </p>

              {/* Progress Bar */}
              <div className="w-full bg-white shadow-sm rounded-full h-3 overflow-hidden mb-4">
                <div 
                  className="h-full bg-gradient-to-r from-[#00D4FF] to-[#00FF88] transition-all duration-300"
                  style={{ width: `${analysisProgress}%` }}
                />
              </div>
              <p className="font-medium text-sm text-xs text-blue-600 mb-8">
                {Math.round(analysisProgress)}% COMPLETE
              </p>

              {/* Scanning Steps */}
              <div className="flex justify-center gap-8 font-medium text-sm text-[10px]">
                <span className={`${analysisProgress > 20 ? 'text-emerald-500' : 'text-slate-500'} transition-colors`}>
                  ✓ SCANNING HABITS
                </span>
                <span className={`${analysisProgress > 50 ? 'text-emerald-500' : 'text-slate-500'} transition-colors`}>
                  ✓ EVALUATING KNOWLEDGE
                </span>
                <span className={`${analysisProgress > 80 ? 'text-emerald-500' : 'text-slate-500'} transition-colors`}>
                  {analysisProgress > 80 ? '✓' : '○'} CALCULATING RISK
                </span>
              </div>
            </>
          ) : (
            <div className="">
              {/* Result Reveal */}
              <div className="mb-8">
                {modeResult === "PROFESSIONAL" && (
                  <div className="w-24 h-24 mx-auto rounded-full bg-emerald-50 border-2 border-[#00FF88] flex items-center justify-center ">
                    <TrendingUp className="w-12 h-12 text-emerald-500" />
                  </div>
                )}
                {modeResult === "INTERMEDIATE" && (
                  <div className="w-24 h-24 mx-auto rounded-full bg-[rgba(255,215,0,0.1)] border-2 border-[#FFD700] flex items-center justify-center ">
                    <Target className="w-12 h-12 text-yellow-500" />
                  </div>
                )}
                {modeResult === "BEGINNER" && (
                  <div className="w-24 h-24 mx-auto rounded-full bg-blue-50 border-2 border-blue-200 flex items-center justify-center ">
                    <Sparkles className="w-12 h-12 text-blue-600" />
                  </div>
                )}
              </div>

              <h2 className="font-semibold text-3xl font-bold text-blue-600 mb-2 tracking-wider">
                🎯 PROFILE CLASSIFIED
              </h2>
              
              <div className="bg-white border border-slate-200 shadow-sm rounded-xl p-6 inline-block mb-6">
                <span className="font-semibold text-2xl font-bold">
                  {modeResult === "PROFESSIONAL" && <span className="text-emerald-500">PROFESSIONAL INVESTOR</span>}
                  {modeResult === "INTERMEDIATE" && <span className="text-yellow-500">INTERMEDIATE INVESTOR</span>}
                  {modeResult === "BEGINNER" && <span className="text-blue-600">BEGINNER INVESTOR</span>}
                </span>
              </div>

              <p className=" text-slate-500 text-sm max-w-md mx-auto">
                {modeResult === "PROFESSIONAL" && "Advanced financial literacy detected. Full analytics dashboard access granted."}
                {modeResult === "INTERMEDIATE" && "Moderate experience detected. Guided insights enabled for your protection."}
                {modeResult === "BEGINNER" && "Learning mode activated. Educational guidance prioritized for your journey."}
              </p>

              <button className="mt-8 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors px-8 py-3 rounded-lg tracking-wider hover:shadow-[0_0_25px_rgba(0,212,255,0.5)] transition-all">
                ENTER YOUR COMMAND CENTER →
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-8 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,212,255,0.03),transparent_70%)]" />
      
      <div className="w-full max-w-[700px] relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3 mb-4">
            <Shield className="w-6 h-6 text-blue-600" />
            <h1 className="font-semibold text-2xl font-bold text-blue-600 tracking-wider">
              ASSESSMENT PROTOCOL
            </h1>
          </div>
          <p className=" text-slate-500 text-sm">
            Financial literacy evaluation for personalized intelligence
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-3">
            <div className="flex gap-2">
              {questions.map((_, idx) => (
                <div
                  key={idx}
                  className={`progress-segment flex-1 h-2 transition-all ${
                    idx < currentStep
                      ? "filled"
                      : idx === currentStep
                      ? "filled opacity-80"
                      : ""
                  }`}
                />
              ))}
            </div>
            <span className="font-medium text-sm text-xs text-slate-500 ml-4">
              STEP {String(currentStep + 1).padStart(2, "0")} / {String(questions.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white border border-slate-200 shadow-sm rounded-xl p-8">
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <span className="font-semibold text-xs text-blue-600 tracking-wider">
                Q.{String(questions[currentStep].id).padStart(2, "0")}
              </span>
              <div className="flex-1 h-px bg-[rgba(0,212,255,0.2)]" />
            </div>
            <h2 className="font-semibold text-xl font-semibold text-slate-900">
              {questions[currentStep].text}
            </h2>
          </div>

          {/* Options Grid */}
          <div className="grid grid-cols-2 gap-4">
            {questions[currentStep].options.map((option) => {
              const isSelected = answers[questions[currentStep].id] === option.value;
              return (
                <button
                  key={option.value}
                  onClick={() => handleAnswer(option.value)}
                  className={`answer-option p-4 text-left ${
                    isSelected ? "selected" : ""
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                        isSelected 
                          ? "border-blue-200 bg-[#00D4FF]" 
                          : "border-[rgba(0,212,255,0.3)]"
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3 text-[#03080F]" />}
                    </div>
                    <span className=" text-sm text-slate-900">{option.label}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Navigation */}
          <div className="mt-8 flex justify-between items-center pt-6 border-t border-slate-200">
            <button
              onClick={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
              disabled={currentStep === 0}
              className="font-medium text-sm text-xs text-slate-500 hover:text-blue-600 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              ← PREVIOUS
            </button>
            <span className="font-medium text-sm text-xs text-slate-500">
              {Object.keys(answers).length} of {questions.length} answered
            </span>
          </div>
        </div>

        {/* Bottom Info */}
        <div className="mt-6 text-center">
          <p className="font-medium text-sm text-[10px] text-slate-500 tracking-widest">
            [ SECURE ASSESSMENT · NO DATA STORED · REAL-TIME ANALYSIS ]
          </p>
        </div>
      </div>
    </div>
  );
}
