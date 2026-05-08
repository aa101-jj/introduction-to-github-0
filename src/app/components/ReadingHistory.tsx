"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock, BookOpen, Trash2 } from "lucide-react";

export default function ReadingHistory() {
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await fetch("/api/user/history");
      const data = await res.json();
      if (Array.isArray(data)) setHistory(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return (
    <div className="flex flex-col gap-4 animate-pulse">
        {[1,2,3].map(i => <div key={i} className="h-24 bg-white/5 rounded-2xl" />)}
    </div>
  );

  if (history.length === 0) return (
    <div className="p-12 text-center border-2 border-dashed border-white/5 rounded-3xl">
        <BookOpen className="w-8 h-8 text-white/5 mx-auto mb-4" />
        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20">No history synchronized yet</p>
    </div>
  );

  return (
    <div className="space-y-4">
      {history.map((item) => (
        <Link 
            key={item._id} 
            href={`/read/${item.mediaId?._id}`}
            className="group flex gap-4 p-4 bg-white/5 hover:bg-white/10 border border-white/5 rounded-2xl transition-all items-center"
        >
          <div className="relative w-16 h-20 rounded-xl overflow-hidden flex-shrink-0">
             <Image 
                src={item.mediaId?.thumbnailUrl || "/logo.png"} 
                alt="Manga" 
                fill 
                className="object-cover transition-transform group-hover:scale-110"
             />
          </div>
          <div className="flex-grow">
            <h3 className="text-xs font-black uppercase text-white line-clamp-1">{item.mediaId?.title}</h3>
            <p className="text-[9px] font-bold text-purple-400 uppercase tracking-widest mt-1">Fragment {item.chapterNumber}</p>
            <div className="flex items-center gap-2 mt-2 text-white/20">
               <Clock className="w-3 h-3" />
               <span className="text-[8px] font-bold uppercase tracking-widest">
                  {new Date(item.viewedAt).toLocaleDateString()}
               </span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
