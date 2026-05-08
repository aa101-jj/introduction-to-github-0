"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Shield, Lock, Zap, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";

import { useLanguage } from "../context/LanguageContext";

export default function AdminGate() {
  const { t } = useLanguage();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "admin123") {
      document.cookie = "fante_admin_auth=authenticated; path=/; max-age=86400";
      router.push("/admin");
    } else {
      setError(t("admin_gate_error"));
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-black p-6">
      {/* Back Button */}
      <div className="fixed top-8 left-8 z-[200]">
          <button 
            onClick={() => router.push("/")} 
            className="group flex items-center gap-3 px-6 py-3 bg-white/5 hover:bg-white/10 backdrop-blur-3xl border border-white/10 rounded-full transition-all active:scale-95"
          >
            <div className="w-8 h-8 bg-white/5 rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                <ArrowLeft className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/70 group-hover:text-white transition-colors">
                {t("back_to_home")}
            </span>
          </button>
      </div>

      <div className="w-full max-w-md bg-white/5 border border-white/10 rounded-[2.5rem] p-12 backdrop-blur-3xl relative overflow-hidden group">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-cyan-400 opacity-30" />
        
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6 border border-white/5 group-hover:scale-110 transition-transform">
            <Shield className="w-8 h-8 text-purple-400" />
          </div>
          <h1 className="text-3xl font-black italic uppercase tracking-tighter text-white mb-2">{t("admin_gate_title")}</h1>
          <p className="text-white/20 text-[10px] font-bold uppercase tracking-[0.4em]">{t("admin_gate_subtitle")}</p>
        </div>

        <form onSubmit={handleLogin} className="flex flex-col gap-8">
          <div className="space-y-4">
            <div className="flex justify-between items-center px-1">
                <label className="text-[10px] font-black text-white/30 uppercase tracking-widest">{t("admin_gate_key")}</label>
                <Lock className="w-3 h-3 text-white/20" />
            </div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-black/50 border border-white/5 rounded-2xl p-5 text-white focus:border-purple-500/50 focus:outline-none transition-all text-center tracking-[0.8em] font-black"
              placeholder="••••••••"
              required
            />
          </div>

          {error && (
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-red-500 text-[9px] font-black text-center uppercase tracking-widest"
            >
              {error}
            </motion.p>
          )}

          <button
            type="submit"
            className="group relative bg-white text-black font-black py-5 rounded-2xl uppercase tracking-[0.3em] overflow-hidden transition-all hover:bg-purple-600 hover:text-white"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
                {t("admin_gate_btn")} <Zap className="w-4 h-4" />
            </span>
          </button>
        </form>
      </div>
    </main>
  );
}
