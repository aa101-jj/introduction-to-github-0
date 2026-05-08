"use client";
import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Play, BookOpen, Star, Clock, Calendar, Shield, ArrowLeft, Share2, Heart, Layers, Zap } from "lucide-react";
import Link from "next/link";

import { useLanguage } from "../../context/LanguageContext";

export default function DetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const { t } = useLanguage();
  const [media, setMedia] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);
  const [userRating, setUserRating] = useState(0);

  useEffect(() => {
    // Fetch Media
    fetch("/api/media")
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          const item = data.find((m: any) => m._id === id);
          if (item) setMedia(item);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));

    // Check if favorite
    fetch(`/api/favorites?mediaId=${id}`)
      .then(res => res.json())
      .then(data => setIsFavorite(data.isFavorite));
  }, [id]);

  const handleFavorite = async () => {
    const res = await fetch("/api/favorites", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mediaId: id })
    });
    const data = await res.json();
    if (data.isFavorite !== undefined) setIsFavorite(data.isFavorite);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: media.title,
          text: media.description,
          url: window.location.href,
        });
      } catch (err) {
        console.error("Share failed:", err);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard!");
    }
  };

  const handleRate = async (value: number) => {
    const res = await fetch("/api/rating", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mediaId: id, rating: value })
    });
    const data = await res.json();
    if (data.average) {
      setMedia({ ...media, rating: { average: data.average, count: data.count } });
      setUserRating(value);
    }
  };

  if (loading) return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="relative">
        <div className="w-24 h-24 border-2 border-purple-500/20 rounded-full animate-ping" />
        <Zap className="w-8 h-8 text-purple-500 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
      </div>
    </div>
  );

      if (!media) return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center text-white p-6">
      <Layers className="w-16 h-16 text-white/10 mb-6" />
      <h1 className="text-4xl font-black uppercase tracking-tighter mb-4">{t("details_lost_signal")}</h1>
      <p className="text-gray-500 uppercase tracking-widest text-xs mb-8">NODE {id} OFFLINE</p>
      <button onClick={() => router.back()} className="px-8 py-3 bg-white text-black font-black uppercase tracking-widest rounded-full hover:bg-purple-500 hover:text-white transition-all">
        {t("details_return")}
      </button>
    </div>
  );

  const isAnime = media.type === "Anime";

  return (
    <main className="min-h-screen bg-[#050505] text-white selection:bg-purple-500/30 overflow-x-hidden">
      {/* Background Hero Banner */}
      <div className="relative h-[60vh] md:h-[80vh] w-full overflow-hidden">
        <motion.div 
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.4 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0"
        >
          <img src={media.thumbnailUrl} className="w-full h-full object-cover blur-sm brightness-50" alt="Background" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-transparent" />
        
        {/* Navigation Over Banner */}
        <div className="absolute top-28 left-6 md:left-20 z-20">
          <button onClick={() => router.back()} className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-white/50 hover:text-white transition-colors group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform rotate-180" /> {t("back_to_home")}
          </button>
        </div>
      </div>

      {/* Main Content Info */}
      <div className="relative -mt-64 md:-mt-80 px-6 md:px-20 pb-20 z-10">
        <div className="flex flex-col md:flex-row gap-12 lg:gap-20 items-start">
          {/* Poster Card */}
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="w-full md:w-80 lg:w-96 flex-shrink-0"
          >
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-[2.5rem] blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative aspect-[3/4.5] rounded-[2.5rem] overflow-hidden border border-white/10 bg-black">
                <img src={media.thumbnailUrl} className="w-full h-full object-cover" alt={media.title} />
              </div>
            </div>
            
            <div className="mt-8 grid grid-cols-2 gap-4">
              <button 
                onClick={handleFavorite}
                className={`flex items-center justify-center gap-2 p-4 rounded-2xl border transition-all ${isFavorite ? 'bg-purple-500/20 border-purple-500 text-purple-400' : 'bg-white/5 border-white/5 text-white/60 hover:text-white hover:bg-white/10'}`}
              >
                <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} /> 
                <span className="text-[10px] font-black uppercase tracking-widest">{isFavorite ? t("details_favorited") : t("details_favorite")}</span>
              </button>
              <button 
                onClick={handleShare}
                className="flex items-center justify-center gap-2 p-4 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/5 transition-all text-white/60 hover:text-white"
              >
                <Share2 className="w-4 h-4" /> <span className="text-[10px] font-black uppercase tracking-widest">{t("details_share")}</span>
              </button>
            </div>
          </motion.div>

          {/* Metadata & Description */}
          <div className="flex-grow pt-10 md:pt-20">
            <motion.div
              initial={{ x: 30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className="px-4 py-1.5 bg-purple-500 text-black text-[10px] font-black uppercase tracking-widest rounded-full">
                  {t(`nav_${media.type.toLowerCase()}`)}
                </span>
                <div className="px-4 py-1.5 bg-white/5 border border-white/10 text-white/60 text-[10px] font-black uppercase tracking-widest rounded-full flex items-center gap-4 relative group/rating">
                  <div className="flex items-center gap-1.5 border-r border-white/10 pr-3">
                    <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" /> {media.rating?.average || "0.0"} 
                    <span className="opacity-40 text-[8px]">({media.rating?.count || 0})</span>
                  </div>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((val) => (
                      <button 
                        key={val} 
                        onClick={() => handleRate(val)}
                        className={`transition-colors hover:scale-110 ${userRating >= val || (media.rating?.average >= val) ? 'text-yellow-500' : 'text-white/20'}`}
                      >
                        <Star className={`w-3.5 h-3.5 ${userRating >= val ? 'fill-current' : ''}`} />
                      </button>
                    ))}
                  </div>
                </div>
                <span className="px-4 py-1.5 bg-white/5 border border-white/10 text-white/60 text-[10px] font-black uppercase tracking-widest rounded-full flex items-center gap-2">
                  <Clock className="w-3 h-3 text-cyan-400" /> {t("details_ongoing")}
                </span>
              </div>

              <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-none mb-8 text-white">
                {media.title}
              </h1>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
                <div>
                  <p className="text-white/20 text-[10px] font-black uppercase tracking-widest mb-2">{t("details_year")}</p>
                  <p className="text-white font-bold text-lg">{media.year || "2024"}</p>
                </div>
                <div>
                  <p className="text-white/20 text-[10px] font-black uppercase tracking-widest mb-2">{isAnime ? t("details_studio") : t("details_author")}</p>
                  <p className="text-white font-bold text-lg">{isAnime ? (media.studio || "MAPPA") : (media.author || "Unknown")}</p>
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-6 mb-16">
                <Link 
                  href={isAnime ? `/watch/${media._id}` : `/read/${media._id}`}
                  className="inline-flex items-center justify-center gap-3 px-12 py-5 bg-white text-black font-black uppercase tracking-[0.2em] rounded-full hover:bg-purple-500 hover:text-white transition-all shadow-2xl group"
                >
                  {isAnime ? <Play className="w-5 h-5 fill-current" /> : <BookOpen className="w-5 h-5" />}
                  {isAnime ? t("details_launch_stream") : t("details_initiate_reader")}
                  <ArrowLeft className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                </Link>
                
                <button 
                  onClick={() => document.getElementById('comments')?.scrollIntoView({ behavior: 'smooth' })}
                  className="inline-flex items-center justify-center gap-3 px-12 py-5 bg-white/5 text-white/60 font-black uppercase tracking-[0.2em] rounded-full hover:bg-white/10 hover:text-white border border-white/10 transition-all"
                >
                  {t("details_chapters")}
                </button>
              </div>

              <div className="space-y-6 max-w-3xl mb-20">
                <h3 className="text-sm font-black uppercase tracking-[0.4em] text-purple-400">{t("details_synopsis")}</h3>
                <p className="text-gray-400 text-lg leading-relaxed font-medium">
                  {media.description}
                </p>
              </div>

              <div id="comments" className="pt-20 border-t border-white/5">
                <Comments mediaId={id as string} />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </main>
  );
}

import Comments from "../../components/Comments";
