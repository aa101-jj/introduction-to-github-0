"use client";
import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function WatchPage() {
  const { id } = useParams();
  const [media, setMedia] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetch("/api/media")
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          const item = data.find((m: any) => m._id === id);
          if (item) setMedia(item);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="min-h-screen pt-32 bg-black text-center text-white font-black uppercase tracking-widest animate-pulse">Loading Episode...</div>;
  if (!media) return <div className="min-h-screen pt-32 bg-black text-center text-white">Media Not Found</div>;

  return (
    <main className="min-h-screen pt-24 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-4 md:px-10 pb-20">
        <div className="bg-[#111] rounded-2xl overflow-hidden shadow-2xl border border-white/5">
          <div className="aspect-video bg-black relative flex items-center justify-center">
            {media.mediaUrl ? (
              <video 
                src={media.mediaUrl} 
                controls 
                autoPlay 
                className="w-full h-full"
                poster={media.thumbnailUrl}
              />
            ) : (
              <div className="text-center">
                <span className="text-6xl block mb-4">🚫</span>
                <p className="text-gray-500 font-bold uppercase tracking-widest">No Video File Linked</p>
              </div>
            )}
          </div>
          
          <div className="p-6 md:p-10 border-t border-white/5">
            <div className="flex flex-col md:flex-row justify-between items-start gap-6">
              <div>
                <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-400">
                  {media.title}
                </h1>
                <div className="flex gap-3 mb-6">
                  <span className="bg-purple-600 text-xs px-3 py-1 rounded font-bold">EPISODE {media.number}</span>
                  <span className="bg-gray-800 text-xs px-3 py-1 rounded font-bold">TYPE: {media.type}</span>
                </div>
                <p className="text-gray-400 text-sm md:text-lg leading-relaxed max-w-3xl">
                  {media.description}
                </p>
              </div>
              <button 
                onClick={() => router.back()}
                className="bg-white/10 hover:bg-white/20 text-white font-bold py-3 px-8 rounded-lg transition-all text-sm uppercase tracking-widest"
              >
                Go Back
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
