"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Canvas } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere } from "@react-three/drei";
import { motion } from "framer-motion";

export default function UnifiedLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Professional Auth Logic Simulation
    setTimeout(() => {
        // If it's the admin email, go to admin, otherwise it's a normal user
        if (email.toLowerCase() === "admin@fante.com" && password === "admin123") {
            document.cookie = "fante_admin_auth=authenticated; path=/; max-age=86400";
            router.push("/admin");
        } else if (email && password.length >= 6) {
            // General user login
            document.cookie = "fante_user_auth=authenticated; path=/; max-age=86400";
            router.push("/");
        } else {
            setError("❌ Invalid Credentials. Please check your email and password.");
        }
        setLoading(false);
    }, 1500);
  };

  return (
    <main className="min-h-screen relative bg-[#050505] flex items-center justify-center p-6 overflow-hidden">
      {/* 3D Background Decoration */}
      <div className="absolute inset-0 z-0 opacity-30">
        <Canvas>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={2} color="#a855f7" />
          <Float speed={2} rotationIntensity={1} floatIntensity={1}>
            <Sphere args={[1, 100, 200]} scale={2.5}>
              <MeshDistortMaterial color="#4f46e5" speed={2} distort={0.4} radius={1} />
            </Sphere>
          </Float>
        </Canvas>
      </div>

      <div className="w-full max-w-md bg-black/40 backdrop-blur-3xl border border-white/10 rounded-[2.5rem] p-10 md:p-14 shadow-[0_50px_100px_rgba(0,0,0,0.5)] z-10 relative">
        <div className="text-center mb-10">
          <Link href="/">
            <h1 className="text-5xl font-black italic uppercase tracking-tighter text-white mb-4 hover:scale-105 transition-transform inline-block">Fante</h1>
          </Link>
          <h2 className="text-xl font-bold text-gray-300">Welcome Back</h2>
          <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mt-2">Enter the next dimension</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] ml-2">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:border-purple-500 focus:bg-white/10 focus:outline-none transition-all placeholder:text-gray-700"
              placeholder="name@example.com"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] ml-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:border-purple-500 focus:bg-white/10 focus:outline-none transition-all placeholder:text-gray-700"
              placeholder="••••••••"
              required
            />
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 p-3 rounded-xl text-red-500 text-[10px] font-bold text-center uppercase tracking-widest">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="group relative w-full bg-white text-black font-black py-4 rounded-2xl uppercase tracking-widest hover:bg-purple-600 hover:text-white transition-all shadow-[0_20px_40px_rgba(255,255,255,0.05)] disabled:bg-gray-800"
          >
            {loading ? (
                <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    Authenticating...
                </span>
            ) : "Join the Dimension"}
          </button>
        </form>

        <div className="mt-12 text-center space-y-6">
            <p className="text-gray-500 text-xs font-medium">
                Don't have an account? <Link href="#" className="text-white hover:text-purple-400 font-bold underline underline-offset-8 transition-colors">Create one</Link>
            </p>
            
            <div className="pt-8 border-t border-white/5">
                <p className="text-[9px] font-black uppercase tracking-[0.3em] text-gray-600 mb-6">Or continue with</p>
                <div className="flex items-center justify-center gap-6">
                    <motion.button 
                        whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.1)" }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => alert("Google Login arriving in the next update!")}
                        className="p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-all cursor-pointer border border-white/5"
                    >
                        <svg className="w-5 h-5 opacity-70" fill="currentColor" viewBox="0 0 24 24"><path d="M12.48 10.92v3.28h7.84c-.24 1.84-.909 3.264-2.09 4.413-1.21 1.144-3.14 2.384-6.23 2.384-5.22 0-9.41-4.23-9.41-9.5s4.19-9.5 9.41-9.5c2.82 0 4.92 1.11 6.38 2.52l2.35-2.35c-2.43-2.31-5.63-3.08-8.73-3.08-6.14 0-11.41 5.27-11.41 11.41s5.27 11.41 11.41 11.41c3.27 0 5.75-1.07 7.64-3.03 1.95-2.01 2.58-4.8 2.58-7.14 0-.52-.05-1.03-.13-1.52h-10.1z"/></svg>
                    </motion.button>
                    <motion.button 
                        whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.1)" }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => alert("Github Login arriving in the next update!")}
                        className="p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-all cursor-pointer border border-white/5"
                    >
                        <svg className="w-5 h-5 opacity-70" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.042-1.416-4.042-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                    </motion.button>
                </div>
            </div>
        </div>
      </div>
    </main>
  );
}
