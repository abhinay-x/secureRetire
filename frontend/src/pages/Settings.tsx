import React from "react";
import { motion } from "framer-motion";
import Sidebar from "@/components/layout/Sidebar";
import TopNav from "@/components/layout/TopNav";
import { User, Shield, Bell, Key, Laptop, Eye, EyeOff, Globe, Smartphone, LogOut } from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import { cn } from "@/lib/utils";

export default function Settings() {
  const { user } = useAuthStore();
  const [showPassword, setShowPassword] = React.useState(false);

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar />
      <div className="flex-1 flex flex-col ml-[260px]">
        <TopNav />
        <main className="flex-1 p-8 overflow-y-auto space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-3xl font-black text-slate-900 font-heading">Profile & Security</h1>
            <p className="text-slate-500 font-medium">Manage your identity, security protocols, and session integrity.</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Account Profile */}
            <div className="lg:col-span-2 space-y-8">
              <section className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm p-8">
                <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                  <User className="w-5 h-5 text-blue-600" />
                  Account Identity
                </h3>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Full Name</label>
                    <input 
                      type="text" 
                      defaultValue={user?.name || "Commander"}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition-all font-bold text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Email Node</label>
                    <input 
                      type="email" 
                      defaultValue={user?.email || "user@secureretire.io"}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition-all font-bold text-sm"
                    />
                  </div>
                </div>
                <button className="mt-8 bg-slate-900 text-white px-8 py-3 rounded-xl font-bold text-sm hover:bg-black transition-all shadow-lg shadow-slate-900/10">
                  Update Identity
                </button>
              </section>

              <section className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm p-8">
                <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-emerald-600" />
                  Security Protocols
                </h3>
                <div className="space-y-6">
                  <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                        <Key className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm">Two-Factor Authentication</h4>
                        <p className="text-xs text-slate-500">Add an extra layer of security to your account.</p>
                      </div>
                    </div>
                    <div className="w-12 h-6 bg-emerald-500 rounded-full flex items-center px-1 cursor-pointer">
                      <div className="w-4 h-4 bg-white rounded-full shadow-sm ml-auto" />
                    </div>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-slate-100">
                    <h4 className="font-bold text-sm">Change Access Key</h4>
                    <div className="grid grid-cols-2 gap-6">
                      <div className="relative">
                        <input 
                          type={showPassword ? "text" : "password"} 
                          placeholder="Current Password"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition-all font-bold text-sm"
                        />
                      </div>
                      <div className="relative">
                        <input 
                          type={showPassword ? "text" : "password"} 
                          placeholder="New Secure Password"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition-all font-bold text-sm"
                        />
                        <button 
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </div>

            {/* Sidebar Settings */}
            <div className="space-y-8">
              <section className="bg-slate-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 blur-[60px] rounded-full" />
                <h3 className="text-sm font-black uppercase tracking-widest text-blue-400 mb-6 flex items-center gap-2">
                  <Laptop className="w-4 h-4" />
                  Active Sessions
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                      <Smartphone className="w-4 h-4 text-emerald-400" />
                    </div>
                    <div className="flex-1 overflow-hidden">
                      <p className="text-xs font-bold truncate">iPhone 15 Pro • Bangalore</p>
                      <p className="text-[10px] text-slate-400">Current Session</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 opacity-60">
                    <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                      <Globe className="w-4 h-4 text-blue-400" />
                    </div>
                    <div className="flex-1 overflow-hidden">
                      <p className="text-xs font-bold truncate">Chrome • MacOS High Sierra</p>
                      <p className="text-[10px] text-slate-400">2 days ago • USA</p>
                    </div>
                  </div>
                </div>
                <button className="w-full mt-8 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-black transition-all flex items-center justify-center gap-2">
                  <LogOut className="w-3.5 h-3.5" />
                  Terminate All Sessions
                </button>
              </section>

              <section className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm p-8">
                <h3 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
                  <Bell className="w-4 h-4" />
                  Privacy Sync
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-600">Public Profile Data</span>
                    <div className="w-10 h-5 bg-slate-200 rounded-full flex items-center px-1">
                      <div className="w-3.5 h-3.5 bg-white rounded-full shadow-sm" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-600">Behavioral Analytics</span>
                    <div className="w-10 h-5 bg-blue-600 rounded-full flex items-center px-1">
                      <div className="w-3.5 h-3.5 bg-white rounded-full shadow-sm ml-auto" />
                    </div>
                  </div>
                </div>
                <p className="mt-6 text-[10px] text-slate-400 leading-relaxed font-medium">
                  We use AES-256 bit encryption to secure your financial identity. Your data never leaves our encrypted nodes.
                </p>
              </section>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
