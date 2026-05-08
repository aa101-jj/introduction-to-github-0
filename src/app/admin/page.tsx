"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, Trash2, LayoutGrid, CheckCircle2, AlertCircle } from "lucide-react";
import Toast from "../components/Toast";

import { useLanguage } from "../context/LanguageContext";

export default function AdminPanel() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState("Anime");
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    number: "",
    year: "",
    author: "",
    thumbnail: null as File | null,
    media: null as File | null,
    images: [] as File[],
  });
  const [loading, setLoading] = useState(false);
  const [mediaList, setMediaList] = useState<any[]>([]);
  const [toast, setToast] = useState<{message: string, type: 'success' | 'error'} | null>(null);

  const fetchMedia = async () => {
    try {
      const res = await fetch("/api/media");
      const data = await res.json();
      if (Array.isArray(data)) setMediaList(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchMedia();
  }, []);

  const handleInputChange = (e: any) => {
    const { name, value, files, multiple } = e.target;
    if (files) {
      if (multiple) {
        setFormData({ ...formData, [name]: Array.from(files) });
      } else {
        setFormData({ ...formData, [name]: files[0] });
      }
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = new FormData();
      data.append("title", formData.title);
      data.append("description", formData.description);
      data.append("type", activeTab);
      data.append("number", formData.number);
      data.append("year", formData.year);
      data.append("author", formData.author);
      
      if (formData.thumbnail) data.append("thumbnail", formData.thumbnail);
      
      if (activeTab === "Anime") {
          if (formData.media) data.append("media", formData.media);
      } else {
          formData.images.forEach((file) => {
              data.append("images", file);
          });
      }

      const response = await fetch("/api/media", { method: "POST", body: data });
      if (response.ok) {
        setToast({ message: "تم إرسال العمل بنجاح إلى الأرشيف", type: "success" });
        setFormData({ title: "", description: "", number: "", year: "", author: "", thumbnail: null, media: null, images: [] });
        fetchMedia();
      } else {
        setToast({ message: "فشل الرفع. تأكد من جودة الاتصال", type: "error" });
      }
    } catch (error) {
      setToast({ message: "خطأ في الاتصال بالسيرفر", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/media?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        setToast({ message: "تم محو البيانات من الوجود", type: "success" });
        fetchMedia();
      }
    } catch (err) {
      setToast({ message: "فشل في حذف المحتوى", type: "error" });
    }
  };

  return (
    <main className="min-h-screen pt-32 pb-20 bg-[#050505] text-white px-6 md:px-10">
      <AnimatePresence>
        {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Form */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }} 
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-5 space-y-8"
        >
          <div className="bg-[#0a0a0a] border border-white/5 rounded-[2.5rem] p-8 md:p-12 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/5 blur-[100px] -z-10 group-hover:bg-purple-600/10 transition-colors" />
            
              <header className="mb-10 text-right">
              <h1 className="text-4xl font-black italic uppercase tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-400">
                لوحة التحكم
              </h1>
              <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.3em] mt-2">إدارة البيانات والأرشيف</p>
            </header>

            <div className="flex gap-2 mb-10 p-1 bg-white/5 rounded-2xl direction-rtl" dir="rtl">
              {["Anime", "Manga", "Manhwa"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                    activeTab === tab ? "bg-white text-black shadow-xl" : "text-gray-500 hover:text-white"
                  }`}
                >
                  {t(`nav_${tab.toLowerCase()}`)}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 text-right" dir="rtl">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest mr-1">العنوان الأصلي</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:border-purple-500 focus:bg-white/10 focus:outline-none transition-all placeholder:text-gray-800"
                  placeholder="حدد اسم العمل..."
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest mr-1">المؤلف</label>
                    <input
                        type="text"
                        name="author"
                        value={formData.author}
                        onChange={handleInputChange}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:border-purple-500 focus:outline-none"
                    />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest mr-1">سنة الإصدار</label>
                    <input
                        type="number"
                        name="year"
                        value={formData.year}
                        onChange={handleInputChange}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:border-purple-500 focus:outline-none"
                    />
                 </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest mr-1">الوصف المختصر</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                  rows={3}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:border-purple-500 focus:bg-white/10 focus:outline-none transition-all resize-none placeholder:text-gray-800"
                  placeholder="..."
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest mr-1">{activeTab === "Anime" ? "رقم الحلقة" : "رقم الفصل"}</label>
                    <input
                        type="number"
                        name="number"
                        value={formData.number}
                        onChange={handleInputChange}
                        required
                        className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:border-purple-500 focus:outline-none"
                    />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest mr-1">غلاف العمل</label>
                    <div className="relative">
                        <input
                            type="file"
                            name="thumbnail"
                            accept="image/*"
                            onChange={handleInputChange}
                            className="absolute inset-0 opacity-0 cursor-pointer z-10"
                        />
                        <div className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-[10px] font-black uppercase text-center text-gray-500 group-hover:border-purple-500/50">
                            {formData.thumbnail ? "تم الاختيار" : "رفع صورة الغلاف"}
                        </div>
                    </div>
                 </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest mr-1">
                    {activeTab === "Anime" ? "ملف الفيديو" : "صور الفصل (متعدد)"}
                </label>
                <div className="relative">
                    <input
                        type="file"
                        name={activeTab === "Anime" ? "media" : "images"}
                        accept={activeTab === "Anime" ? "video/*" : "image/*"}
                        multiple={activeTab !== "Anime"}
                        onChange={handleInputChange}
                        className="absolute inset-0 opacity-0 cursor-pointer z-10"
                    />
                    <div className="w-full bg-purple-500/5 border border-purple-500/10 rounded-2xl p-8 flex flex-col items-center gap-2 group-hover:bg-purple-500/10 transition-all border-dashed">
                        <Upload className="w-8 h-8 text-purple-500" />
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-purple-400">
                            {activeTab === "Anime" 
                                ? (formData.media ? formData.media.name : "رفع فيديو الحلقة") 
                                : (formData.images.length > 0 ? `تم تحديد ${formData.images.length} صور` : "اختيار جميع صور الفصل")}
                        </span>
                    </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-white text-black font-black py-5 rounded-2xl uppercase tracking-[0.3em] text-xs hover:bg-purple-600 hover:text-white transition-all shadow-[0_20px_50px_rgba(255,255,255,0.05)] active:scale-95 disabled:bg-gray-800"
              >
                {loading ? "جاري الرفع..." : "حفظ والمزامنة"}
              </button>
            </form>
          </div>
        </motion.div>

        {/* Right Column: List */}
        <motion.div 
            initial={{ opacity: 0, x: 30 }} 
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-7"
        >
          <div className="bg-[#0a0a0a] border border-white/5 rounded-[2.5rem] p-8 md:p-12 h-full shadow-2xl">
            <header className="flex justify-between items-center mb-10">
                <h2 className="text-2xl font-black uppercase tracking-tighter">Live Assets</h2>
                <div className="flex gap-2 text-gray-500">
                    <LayoutGrid className="w-5 h-5" />
                    <span className="text-xs font-bold uppercase tracking-widest">{mediaList.length} Units</span>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 overflow-y-auto max-h-[70vh] pr-4 custom-scrollbar">
              <AnimatePresence>
                {mediaList.map((item) => (
                  <motion.div
                    key={item._id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden group hover:border-purple-500/30 transition-all shadow-xl"
                  >
                    <div className="aspect-video relative overflow-hidden">
                      {item.thumbnailUrl ? (
                        <img src={item.thumbnailUrl} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="" />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-purple-900/40 to-black flex items-center justify-center text-4xl">
                           {item.type === "Anime" ? "🎬" : "📖"}
                        </div>
                      )}
                      <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest flex items-center gap-1">
                         <div className="w-1 h-1 bg-green-400 rounded-full animate-pulse" />
                         Live
                      </div>
                    </div>
                    <div className="p-5 flex justify-between items-start">
                      <div>
                        <h3 className="font-black text-sm uppercase truncate max-w-[150px]">{item.title}</h3>
                        <p className="text-gray-500 text-[9px] font-bold uppercase mt-1">
                            {item.type} • {item.type === "Anime" ? "EP" : "CH"} {item.number}
                        </p>
                      </div>
                      <button 
                        onClick={() => handleDelete(item._id)}
                        className="p-2 bg-red-500/10 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all active:scale-90"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

      </div>
    </main>
  );
}
