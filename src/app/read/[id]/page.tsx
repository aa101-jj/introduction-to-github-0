"use client";
import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Layout, Minimize, Maximize, Home, RotateCcw, Download, Layers, Zap } from "lucide-react";
import { motion } from "framer-motion";
import Script from "next/script";
import Comments from "../../components/Comments";

declare global {
  interface Window {
    pdfjsLib: any;
  }
}

export default function ReadPage() {
  const { id } = useParams();
  const [media, setMedia] = useState<any>(null);
  const [allMedia, setAllMedia] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [layout, setLayout] = useState<"single" | "strip">("strip");
  const [pdfPages, setPdfPages] = useState<string[]>([]);
  const [pdfLoading, setPdfLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    fetch("/api/media")
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setAllMedia(data);
          const item = data.find((m: any) => m._id === id);
          if (item) {
              setMedia(item);
              // Save to history
              fetch("/api/user/history", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ mediaId: item._id, chapterNumber: item.number })
              }).catch(() => {});
          }
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  const loadPdf = async (url: string) => {
    if (!window.pdfjsLib) return;
    setPdfLoading(true);
    try {
      const loadingTask = window.pdfjsLib.getDocument(url);
      const pdf = await loadingTask.promise;
      const pages: string[] = [];
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale: 2 });
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");
        canvas.height = viewport.height;
        canvas.width = viewport.width;
        await page.render({ canvasContext: context, viewport }).promise;
        pages.push(canvas.toDataURL("image/jpeg", 0.8));
        if (i % 3 === 0 || i === pdf.numPages) setPdfPages([...pages]);
      }
    } catch (err) { console.error(err); } finally { setPdfLoading(false); }
  };

  useEffect(() => {
    if (media?.mediaUrl?.toLowerCase().includes("pdf") && window.pdfjsLib) {
      loadPdf(media.mediaUrl);
    }
  }, [media]);

  const currentIndex = allMedia.findIndex(m => m._id === id);
  const prevMedia = currentIndex > 0 ? allMedia[currentIndex - 1] : null;
  const nextMedia = currentIndex < allMedia.length - 1 ? allMedia[currentIndex + 1] : null;

  if (loading) return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="relative">
        <div className="w-24 h-24 border-2 border-purple-500/20 rounded-full animate-ping" />
        <Zap className="w-8 h-8 text-purple-500 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
      </div>
    </div>
  );

  return (
    <main className="min-h-screen bg-[#020202] text-white selection:bg-purple-500/30">
      <Script 
        src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js" 
        onLoad={() => {
          window.pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
          if (media?.mediaUrl?.toLowerCase().includes("pdf")) loadPdf(media.mediaUrl);
        }}
      />

      <nav className="fixed top-0 w-full h-16 bg-black/60 backdrop-blur-3xl border-b border-white/5 z-[100] px-6 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <button onClick={() => router.back()} className="p-2 hover:bg-white/5 rounded-full text-white/50 hover:text-white transition-all group">
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          </button>
          <div className="hidden sm:block">
            <h1 className="text-xs font-black uppercase tracking-widest text-white/90 truncate max-w-[200px]">{media?.title}</h1>
            <p className="text-[9px] font-black text-purple-500 uppercase tracking-widest mt-1">Fragment {media?.number}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
            <button 
                onClick={() => setLayout(layout === "strip" ? "single" : "strip")}
                className="flex items-center gap-2 text-[9px] font-black uppercase tracking-widest bg-white/5 hover:bg-white/10 px-4 py-2 rounded-lg transition-all border border-white/5 text-white/70"
            >
                {layout === "strip" ? <Minimize className="w-3 h-3" /> : <Maximize className="w-3 h-3" />}
                {layout === "strip" ? "Compact" : "Expanded"}
            </button>
            <div className="w-px h-6 bg-white/5 mx-2" />
            <a href={media?.mediaUrl} download target="_blank" className="p-2 text-white/30 hover:text-white transition-colors">
                <Download className="w-4 h-4" />
            </a>
        </div>
      </nav>

      <div className="pt-24 pb-12 flex flex-col items-center">
        <div className={`w-full ${layout === "strip" ? "max-w-3xl" : "max-w-5xl"} transition-all duration-700 px-4`}>
          {media?.images?.length > 0 ? (
            <div className="flex flex-col gap-1 items-center">
                {media.images.map((img: string, idx: number) => (
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        key={idx} 
                        className="w-full relative group"
                    >
                        <img 
                            src={img} 
                            alt={`Page ${idx + 1}`} 
                            className="w-full h-auto rounded-sm shadow-2xl border border-white/5"
                        />
                    </motion.div>
                ))}
            </div>
          ) : (
            <div className="flex flex-col items-center">
                <div className="relative group w-full">
                    <img 
                        src={media?.mediaUrl} 
                        alt="Manga Content" 
                        className="w-full h-auto rounded-xl shadow-2xl border border-white/5"
                    />
                </div>
            </div>
          )}

          <ChapterEndNavigation prevMedia={prevMedia} nextMedia={nextMedia} />
          
          <div className="mt-20 w-full">
             <Comments mediaId={id as string} chapterNumber={media?.number} />
          </div>
        </div>
      </div>
    </main>
  );
}

function ChapterEndNavigation({ prevMedia, nextMedia }: any) {
    return (
        <div className="mt-20 py-20 px-8 bg-white/5 border border-white/5 rounded-[3rem] w-full text-center backdrop-blur-xl mx-auto">
            <p className="text-white/20 text-[10px] font-black uppercase tracking-[0.8em] mb-8">Chapter Terminal Reached</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
                {prevMedia && (
                    <Link href={`/read/${prevMedia._id}`} className="group p-6 bg-white/5 border border-white/5 rounded-2xl flex flex-col items-start gap-4 hover:border-purple-500/50 transition-all">
                        <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                            <ArrowLeft className="w-4 h-4" />
                        </div>
                        <div className="text-left">
                            <p className="text-[9px] font-black uppercase tracking-widest text-white/30 mb-1">Previous Node</p>
                            <p className="text-xs font-black uppercase text-white/80 line-clamp-1">{prevMedia.title}</p>
                        </div>
                    </Link>
                )}
                {nextMedia && (
                    <Link href={`/read/${nextMedia._id}`} className="group p-6 bg-purple-500/10 border border-purple-500/20 rounded-2xl flex flex-col items-end gap-4 hover:border-purple-500 transition-all">
                        <div className="w-8 h-8 rounded-full bg-purple-500 text-black flex items-center justify-center group-hover:scale-110 transition-transform">
                            <ArrowRight className="w-4 h-4" />
                        </div>
                        <div className="text-right">
                            <p className="text-[9px] font-black uppercase tracking-widest text-purple-500/50 mb-1">Next Sequence</p>
                            <p className="text-xs font-black uppercase text-purple-400 line-clamp-1">{nextMedia.title}</p>
                        </div>
                    </Link>
                )}
            </div>

            <div className="flex items-center justify-center gap-6">
                <Link href="/" className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-white/40 hover:text-white transition-colors">
                    <Home className="w-4 h-4" /> Return to Grid
                </Link>
                <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-white/40 hover:text-white transition-colors">
                    <RotateCcw className="w-4 h-4" /> Re-sync Chapter
                </button>
            </div>
        </div>
    );
}
