"use client";
import { useLanguage } from "../context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="bg-[#050505] border-t border-white/5 py-10 px-6 md:px-20 relative z-10 w-full overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-right">
          <h2 className="text-2xl font-black italic uppercase tracking-tighter">Fante</h2>
          <p className="text-gray-500 text-xs mt-2 uppercase tracking-widest">{t("footer_dimension")}</p>
        </div>
        <div className="flex gap-8 text-[10px] font-bold uppercase tracking-widest text-gray-400">
          <a href="#" className="hover:text-white transition-colors">{t("footer_privacy")}</a>
          <a href="#" className="hover:text-white transition-colors">{t("footer_terms")}</a>
          <a href="#" className="hover:text-white transition-colors">{t("footer_contact")}</a>
        </div>
        <p className="text-gray-600 text-[10px] uppercase font-medium">
          © 2024 Fante Platform. {t("footer_rights")}
        </p>
      </div>
    </footer>
  );
}
