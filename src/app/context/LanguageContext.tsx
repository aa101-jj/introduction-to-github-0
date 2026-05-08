"use client";
import React, { createContext, useContext, useState, useEffect } from "react";

type Language = "en" | "ar";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    nav_anime: "Anime",
    nav_manga: "Manga",
    nav_manhwa: "Manhwa",
    search_placeholder: "Search Nexus...",
    hero_title: "Fante Nexus",
    hero_subtitle: "Your senses are the interface. Pure interaction, zero latency.",
    enter_nexus: "Enter Nexus",
    official_platform: "Official Platform",
    archive: "Archive",
    view_details: "View Details",
    read_now: "Read Now",
    back_to_home: "Back to Home",
    login_welcome: "Welcome Back",
    login_register: "Register",
    login_signin: "Sign In",
    login_email: "Email Address",
    login_password: "Security Key",
    login_btn: "Access Terminal",
    register_btn: "Initialize Account",
    ai_status: "AI Status",
    ai_scanning: "Scanning",
    ai_active: "Active",
    ai_offline: "Offline",
  },
  ar: {
    nav_anime: "أنمي",
    nav_manga: "مانجا",
    nav_manhwa: "مانهوا",
    search_placeholder: "ابحث في نيكسوس...",
    hero_title: "نيكسوس فانتي",
    hero_subtitle: "حواسك هي الواجهة. تفاعل خالص، بدون أي تأخير.",
    enter_nexus: "دخول نيكسوس",
    official_platform: "المنصة الرسمية",
    archive: "الأرشيف",
    view_details: "عرض التفاصيل",
    read_now: "اقرأ الآن",
    back_to_home: "الرجوع للرئيسية",
    login_welcome: "نيكسوس فانتي",
    login_register: "حساب جديد",
    login_signin: "دخول الهوية",
    login_subtitle: "افتح المحتوى الحصري والمكافآت",
    login_username: "اسم الهوية",
    login_email: "البريد الإلكتروني",
    login_password: "مفتاح الأمان",
    login_btn: "دخول المحطة",
    register_btn: "تهيئة الحساب",
    ai_status: "حالة الذكاء الاصطناعي",
    ai_scanning: "جاري الفحص",
    ai_active: "نشط",
    ai_offline: "غير متصل",
    admin_dashboard: "لوحة التحكم",
    admin_add_new: "إضافة عمل جديد",
    admin_title: "العنوان",
    admin_type: "النوع",
    admin_image: "رابط الصورة",
    admin_episodes: "الحلقات/الفصول",
    admin_save: "حفظ العمل",
    admin_cancel: "إلغاء",
    admin_edit: "تعديل",
    admin_delete: "حذف",
    admin_logout: "تسجيل الخروج",
    admin_stats: "الإحصائيات",
    admin_total_media: "إجمالي الأعمال",
    details_launch_stream: "بدء المشاهدة",
    details_initiate_reader: "بدء القراءة",
    details_favorite: "المفضلة",
    details_share: "مشاركة",
    details_lost_signal: "فقدت الإشارة",
    details_return: "الرجوع للشبكة",
    details_year: "سنة الإصدار",
    details_studio: "الاستوديو",
    details_author: "المؤلف",
    details_chapters: "تصفح الفصول",
    details_synopsis: "القصة",
    details_ongoing: "مستمر",
    admin_gate_title: "إدارة نيكسوس",
    admin_gate_subtitle: "مطلوب مصادقة مستوى فرعي",
    admin_gate_key: "مفتاح الواجهة",
    admin_gate_btn: "إنشاء الرابط",
    admin_gate_error: "❌ تم اكتشاف بروتوكول وصول غير مصرح به",
    footer_dimension: "البعد التالي للترفيه",
    footer_privacy: "الخصوصية",
    footer_terms: "الشروط",
    footer_contact: "اتصل بنا",
    footer_rights: "جميع الحقوق محفوظة.",
    side_nav: "التنقل",
    side_home: "الرئيسية",
    side_anime: "مكتبة الأنمي",
    side_manga: "مكتبة المانجا",
    side_settings: "الإعدادات والحساب",
    side_app_settings: "إعدادات التطبيق (تجريبي)",
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const [language, setLanguageState] = useState<Language>("ar");

  useEffect(() => {
    const savedLang = localStorage.getItem("fante_lang") as Language;
    if (savedLang) setLanguageState(savedLang);
    else {
        // Force Arabic as initial default on first load
        document.documentElement.dir = "rtl";
        document.documentElement.lang = "ar";
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("fante_lang", lang);
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  };

  const t = (key: string) => {
    return translations[language][key as keyof typeof translations["en"]] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      <div dir={language === "ar" ? "rtl" : "ltr"}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
};
