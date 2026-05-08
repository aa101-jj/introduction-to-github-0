"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";

export default function MangaPage() {
  const [mangaList, setMangaList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/media")
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          const mangaOnly = data.filter((item: any) => item.type === "Manga" || item.type === "Manhwa");
          setMangaList(mangaOnly);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <main className="min-h-screen pt-32 pb-20 px-6 md:px-20 bg-[#050505]">
      <header className="mb-16 text-center md:text-left">
        <h2 className="text-6xl md:text-9xl font-black uppercase tracking-tighter opacity-10 absolute left-10 top-20 -z-10">LIBRARY</h2>
        <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-400">
          Manga & Manhwa
        </h1>
        <p className="text-gray-400 mt-4 text-sm md:text-lg max-w-2xl uppercase tracking-widest font-bold">
          Explore our collection of legendary stories.
        </p>
      </header>

      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {[1, 2, 3, 4, 5].map(i => (
            <div key={i} className="h-80 bg-[#111] animate-pulse rounded-xl" />
          ))}
        </div>
      ) : mangaList.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {mangaList.map((item: any) => (
            <Link 
              href={`/read/${item._id}`}
              key={item._id} 
              className="relative bg-[#111] rounded-xl overflow-hidden border border-white/10 hover:scale-95 transition-all duration-500 cursor-pointer group shadow-2xl"
            >
              <div className="aspect-[2/3] overflow-hidden">
                {item.thumbnailUrl ? (
                  <img src={item.thumbnailUrl} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-cyan-900 to-black flex items-center justify-center">
                    <span className="text-4xl">📖</span>
                  </div>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-black text-lg uppercase truncate text-white">{item.title}</h3>
                <div className="flex gap-2 mt-2">
                  <span className="bg-cyan-600 text-[9px] px-2 py-1 rounded font-bold text-white">CH {item.number}</span>
                  <span className="bg-gray-800 text-[9px] px-2 py-1 rounded font-bold text-gray-400">{item.type}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 text-gray-500 font-bold uppercase tracking-widest">
          No manga modules found yet.
        </div>
      )}
    </main>
  );
}
