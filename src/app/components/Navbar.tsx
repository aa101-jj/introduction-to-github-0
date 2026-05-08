"use client";
import React, { useState } from "react";
import Link from "next/link";
import Sidebar from "./Sidebar";
import { Search, User, Menu, Zap } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { useSession, signIn, signOut } from "next-auth/react";

export default function Navbar() {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const { data: session } = useSession();
  const pathname = usePathname();
  const { language, setLanguage, t } = useLanguage();
  const [imgError, setImgError] = useState(false);

  const handleLogout = async () => {
    await signOut();
  };

  if (pathname === "/login" || pathname === "/nexus-admin") return null;

  return (
    <>
      <nav className="fixed top-0 w-full h-20 flex justify-between items-center px-6 md:px-12 bg-black/60 backdrop-blur-2xl z-[200] border-b border-white/5">
        <div className="flex items-center gap-12">
          <Link href="/">
            <div className="flex items-center gap-3 group cursor-pointer">
              <div className="w-10 h-10 relative">
                <Image 
                    src="/logo.png" 
                    alt="Fante Logo" 
                    fill 
                    className="object-contain group-hover:scale-110 transition-transform" 
                />
              </div>
              <h1 className="text-xl md:text-2xl font-black tracking-tighter text-white uppercase italic">
                {t("hero_title").split(" ")[0]} 
              </h1>
            </div>
          </Link>

          <ul className="hidden lg:flex gap-8 items-center">
            {["Anime", "Manga", "Manhwa"].map((item) => (
              <li key={item}>
                <Link 
                  href={`/${item.toLowerCase()}`} 
                  className="text-[10px] font-black uppercase tracking-[0.2em] text-white/50 hover:text-white transition-all py-1 border-b-2 border-transparent hover:border-purple-500"
                >
                  {t(`nav_${item.toLowerCase()}`)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        
        <div className="flex items-center gap-4 md:gap-8">
          <div className="hidden md:flex items-center bg-white/5 border border-white/5 rounded-full px-4 py-2 group focus-within:border-purple-500/50 transition-all">
            <Search className="w-4 h-4 text-white/30 group-focus-within:text-purple-400" />
            <input 
              type="text" 
              placeholder={t("search_placeholder")}
              className="bg-transparent border-none outline-none text-xs font-bold uppercase tracking-widest px-3 w-40 lg:w-64 text-white placeholder:text-white/20"
            />
          </div>

          <div className="flex items-center gap-3">
            <button 
                onClick={() => setLanguage(language === "en" ? "ar" : "en")}
                className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-[10px] font-black uppercase tracking-widest text-white/60 hover:text-white hover:bg-white/10 transition-all"
            >
                {language === "en" ? "AR" : "EN"}
            </button>

            {session?.user ? (
              <div className="flex items-center gap-4 group relative">
                <Link href="/settings" className="flex items-center gap-4 group/profile">
                    <div className="flex flex-col items-end hidden md:block">
                    <p className="text-[10px] font-black uppercase tracking-widest text-white group-hover/profile:text-purple-400 transition-colors">{session.user.name}</p>
                    <p className="text-[8px] font-bold text-purple-400 uppercase tracking-widest">
                        {(session.user as any).points || 0} PTS
                    </p>
                    </div>
                    <div className="w-10 h-10 rounded-xl overflow-hidden border border-white/10 group-hover:border-purple-500 transition-all cursor-pointer relative shadow-[0_0_20px_rgba(168,85,247,0.2)] bg-white/5">
                    {imgError ? (
                        <div className="w-full h-full flex items-center justify-center bg-purple-500/20">
                            <User className="w-5 h-5 text-purple-400" />
                        </div>
                    ) : (
                        <Image 
                            src={session.user.image || `https://api.dicebear.com/7.x/miniavs/svg?seed=${session.user.name}`} 
                            alt="Profile" 
                            fill 
                            className="object-cover group-hover:scale-110 transition-transform"
                            onError={() => setImgError(true)}
                        />
                    )}
                    </div>
                </Link>
                <button 
                  onClick={handleLogout}
                  className="p-2 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 transition-all group/logout"
                >
                   <Zap className="w-4 h-4 text-white/40 group-hover/logout:text-white transition-colors" />
                </button>
              </div>
            ) : (
              <button 
                onClick={() => signIn("google")}
                className="p-2 hover:bg-white/5 rounded-full transition-colors text-white/60 hover:text-white"
              >
                <User className="w-5 h-5" />
              </button>
            )}

            <button 
              onClick={() => setSidebarOpen(true)}
              className="p-2 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl transition-all group"
            >
              <Menu className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
            </button>
          </div>
        </div>
      </nav>

      <Sidebar isOpen={isSidebarOpen} onClose={() => setSidebarOpen(false)} />
    </>
  );
}
