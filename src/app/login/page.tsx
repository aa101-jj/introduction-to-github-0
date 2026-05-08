"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { User, Mail, Lock, Zap, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "../context/LanguageContext";

export default function UserAuthPage() {
  const { t } = useLanguage();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ username: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const endpoint = isLogin ? "/api/auth/login" : "/api/auth/register";
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (res.ok) {
          if (isLogin) router.push("/");
          else setIsLogin(true); // Switch to login after registration
      } else {
          setError(data.error || "Something went wrong");
      }
    } catch (err) {
      setError("Connection failure");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#050505] p-6 relative overflow-hidden font-sans text-white">
      {/* Back Button */}
      <div className="fixed top-8 left-8 z-[200]">
          <button 
            onClick={() => router.push("/")} 
            className="group flex items-center gap-3 px-6 py-3 bg-white/5 hover:bg-white/10 backdrop-blur-3xl border border-white/10 rounded-full transition-all active:scale-95"
          >
            <div className="w-8 h-8 bg-white/5 rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                <ArrowRight className="w-4 h-4 rotate-180" />
            </div>
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/70 group-hover:text-white transition-colors">
                {t("back_to_home")}
            </span>
          </button>
      </div>

      {/* Background Ambience */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-500/10 blur-[150px] rounded-full" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-cyan-500/10 blur-[150px] rounded-full" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-xl relative z-10"
      >
        <div className="bg-white/5 border border-white/5 backdrop-blur-3xl rounded-[3rem] p-10 md:p-16 shadow-3xl">
          <div className="text-center mb-12">
            <Link href="/" className="inline-block mb-8">
                <div className="flex items-center gap-4 group">
                    <img src="/logo.png" alt="Logo" className="w-14 h-14 object-contain group-hover:scale-110 transition-transform" />
                    <h1 className="text-3xl font-black italic uppercase tracking-tighter">Fante</h1>
                </div>
            </Link>
            <h2 className="text-4xl font-black uppercase tracking-tighter mb-4">
                {t("login_welcome")}
            </h2>
            <p className="text-gray-500 text-[10px] font-bold uppercase tracking-[0.3em]">
                {t("login_subtitle")}
            </p>
          </div>

          <div className="flex gap-2 p-1 bg-white/5 rounded-2xl mb-10">
              <button 
                onClick={() => setIsLogin(true)}
                className={`flex-1 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${isLogin ? "bg-white text-black shadow-lg" : "text-gray-500"}`}
              >
                  {t("login_signin")}
              </button>
              <button 
                onClick={() => setIsLogin(false)}
                className={`flex-1 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${!isLogin ? "bg-white text-black shadow-lg" : "text-gray-500"}`}
              >
                  {t("login_register")}
              </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <AnimatePresence mode="wait">
                {!isLogin && (
                    <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="space-y-4"
                    >
                        <div className="flex items-center gap-4 bg-white/5 border border-white/5 rounded-2xl p-4 focus-within:border-purple-500 focus-within:bg-white/10 transition-all">
                            <User className="w-5 h-5 text-gray-600" />
                            <input 
                                type="text"
                                placeholder={t("login_username")}
                                value={formData.username}
                                onChange={(e) => setFormData({...formData, username: e.target.value})}
                                className="w-full bg-black/40 border border-white/5 rounded-2xl py-4 pl-12 pr-6 focus:border-purple-500/50 outline-none text-xs font-bold uppercase tracking-widest transition-all"
                                required={!isLogin}
                            />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="space-y-6">
                <div className="relative group">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-purple-400 transition-colors" />
                    <input 
                        type="email"
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full bg-black/40 border border-white/5 rounded-2xl py-4 pl-12 pr-6 focus:border-purple-500/50 outline-none text-xs font-bold uppercase tracking-widest transition-all"
                        required
                    />
                </div>
                <div className="relative group">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-purple-400 transition-colors" />
                    <input 
                        type="password"
                        placeholder="Security Key"
                        value={formData.password}
                        onChange={(e) => setFormData({...formData, password: e.target.value})}
                        className="w-full bg-black/40 border border-white/5 rounded-2xl py-4 pl-12 pr-6 focus:border-purple-500/50 outline-none text-xs font-bold uppercase tracking-widest transition-all"
                        required
                    />
                </div>
            </div>

            {error && <p className="text-red-500 text-[10px] font-black text-center uppercase tracking-widest animate-pulse">{error}</p>}

            <button 
                type="submit"
                disabled={loading}
                className="w-full py-5 bg-white text-black font-black uppercase tracking-[0.3em] rounded-2xl hover:bg-purple-500 hover:text-white transition-all shadow-2xl flex items-center justify-center gap-3 active:scale-95 disabled:opacity-50"
            >
                {loading ? "Syncing..." : isLogin ? "Access Terminal" : "Initialize Account"}
                <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-12 pt-8 border-t border-white/5 text-center">
              <p className="text-white/20 text-[10px] font-bold uppercase tracking-widest mb-6">Or continue with third-party relay</p>
              <div className="flex justify-center gap-4">
                  <button className="p-4 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 transition-all group">
                      <div className="w-5 h-5 text-white/40 group-hover:text-white font-black flex items-center justify-center">?</div>
                  </button>
                  <button className="p-4 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 transition-all group">
                      <div className="w-5 h-5 text-white/40 group-hover:text-white font-black">G+</div>
                  </button>
              </div>
          </div>
        </div>
      </motion.div>
    </main>
  );
}
