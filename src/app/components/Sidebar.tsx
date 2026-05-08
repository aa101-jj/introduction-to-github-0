"use client";
import React from "react";
import Link from "next/link";
import { useLanguage } from "../context/LanguageContext";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

import ReadingHistory from "./ReadingHistory";
import { useSession } from "next-auth/react";

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const { t } = useLanguage();
  const { data: session } = useSession();

  return (
    <>
      <div 
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[250] transition-opacity duration-500 ${isOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        onClick={onClose}
      />
      
      <aside className={`fixed top-0 left-0 h-full w-[350px] bg-[#0a0a0a] border-r border-white/5 z-[300] transition-transform duration-500 ease-out shadow-[20px_0_50px_rgba(0,0,0,0.5)] ${isOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="p-8 h-full flex flex-col overflow-y-auto">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-2xl font-black italic uppercase text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-400 font-black">Fante</h2>
            <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </div>

          <nav className="space-y-12">
            <div>
              <p className="text-[10px] font-black text-gray-600 uppercase tracking-[0.3em] mb-4 ml-2">{t("side_nav")}</p>
              <ul className="space-y-2">
                <li>
                  <Link href="/" onClick={onClose} className="flex items-center gap-4 text-sm font-bold text-gray-300 hover:text-white hover:bg-white/5 p-3 rounded-xl transition-all group">
                    <span className="w-1.5 h-1.5 bg-purple-500 rounded-full opacity-0 group-hover:opacity-100 transition-all" />
                    {t("side_home")}
                  </Link>
                </li>
                <li>
                  <Link href="/anime" onClick={onClose} className="flex items-center gap-4 text-sm font-bold text-gray-300 hover:text-white hover:bg-white/5 p-3 rounded-xl transition-all group">
                    <span className="w-1.5 h-1.5 bg-purple-500 rounded-full opacity-0 group-hover:opacity-100 transition-all" />
                    {t("side_anime")}
                  </Link>
                </li>
                <li>
                  <Link href="/manga" onClick={onClose} className="flex items-center gap-4 text-sm font-bold text-gray-300 hover:text-white hover:bg-white/5 p-3 rounded-xl transition-all group">
                    <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full opacity-0 group-hover:opacity-100 transition-all" />
                    {t("side_manga")}
                  </Link>
                </li>
              </ul>
            </div>

            {session && (
              <div>
                <p className="text-[10px] font-black text-gray-600 uppercase tracking-[0.3em] mb-6 ml-2">Recently Synced</p>
                <div onClick={onClose}>
                    <ReadingHistory />
                </div>
              </div>
            )}

            <div>
              <p className="text-[10px] font-black text-gray-600 uppercase tracking-[0.3em] mb-4 ml-2">{t("side_settings")}</p>
              <ul className="space-y-2">
                <li>
                   <Link href="/settings" onClick={onClose} className="flex items-center gap-4 text-sm font-bold text-gray-300 hover:text-white hover:bg-white/5 p-3 rounded-xl transition-all group">
                    <span className="w-1.5 h-1.5 bg-white/20 rounded-full" />
                    {t("side_app_settings")}
                  </Link>
                </li>
                {!session && (
                  <li>
                    <Link href="/login" onClick={onClose} className="flex items-center gap-4 text-sm font-bold text-gray-300 hover:text-white hover:bg-white/5 p-3 rounded-xl transition-all group">
                        <span className="w-1.5 h-1.5 bg-white/20 rounded-full" />
                        {t("login_signin")}
                    </Link>
                  </li>
                )}
              </ul>
            </div>
          </nav>

          <div className="mt-auto pt-8 border-t border-white/5 text-center">
            <p className="text-[9px] text-gray-600 uppercase tracking-widest font-black">Fante Platform v1.2</p>
          </div>
        </div>
      </aside>
    </>
  );
}
