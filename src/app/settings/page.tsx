"use client";
import React, { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { motion } from "framer-motion";
import { Camera, Save, User as UserIcon, Mail, Shield, ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function SettingsPage() {
  const { data: session, update } = useSession();
  const [username, setUsername] = useState("");
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (session?.user) {
      setUsername(session.user.name || "");
      setImage(session.user.image || "");
    }
  }, [session]);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/user/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.url) {
        setImage(data.url);
        alert("Image uploaded! Don't forget to save changes.");
      }
    } catch (err) {
      alert("Failed to upload image.");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/user/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, image }),
      });
      if (res.ok) {
        await update({ name: username, image: image });
        alert("Profile updated successfully!");
        router.refresh();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#050505] text-white pt-32 px-6 md:px-20">
      <div className="max-w-4xl mx-auto">
        <button onClick={() => router.back()} className="flex items-center gap-2 text-white/40 hover:text-white mb-12 transition-colors uppercase text-[10px] font-black tracking-widest">
            <ArrowLeft className="w-4 h-4" /> Back
        </button>

        <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-12">User Settings</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Avatar Section */}
          <div className="flex flex-col items-center gap-6">
             <div className="relative group w-40 h-40">
                <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
                <div className="relative w-full h-full rounded-3xl overflow-hidden border border-white/10 bg-black">
                    <Image 
                        src={image || `https://api.dicebear.com/7.x/miniavs/svg?seed=${username}`} 
                        alt="Avatar" 
                        fill 
                        className="object-cover"
                    />
                </div>
                <label className="absolute bottom-4 right-4 p-2 bg-purple-500 text-black rounded-xl hover:bg-white transition-all cursor-pointer">
                    <Camera className="w-4 h-4" />
                    <input 
                      type="file" 
                      className="hidden" 
                      onChange={handleImageUpload}
                      accept="image/*"
                    />
                </label>
             </div>
             <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em] text-center">
                JPG, PNG OR SVG (MAX. 2MB)
             </p>
          </div>

          {/* Form Section */}
          <div className="md:col-span-2 space-y-8">
             <div className="space-y-4">
                <label className="text-[10px] font-black uppercase tracking-widest text-purple-400">Username</label>
                <div className="relative">
                   <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                   <input 
                      type="text" 
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-12 py-4 text-sm focus:outline-none focus:border-purple-500 transition-all font-bold"
                   />
                </div>
             </div>

             <div className="space-y-4 opacity-50">
                <label className="text-[10px] font-black uppercase tracking-widest text-white/40">Email Address (Linked to Google)</label>
                <div className="relative">
                   <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                   <input 
                      type="text" 
                      value={session?.user?.email || ""} 
                      disabled
                      className="w-full bg-white/5 border border-white/5 rounded-2xl px-12 py-4 text-sm font-bold cursor-not-allowed"
                   />
                </div>
             </div>

             <div className="pt-8 group">
                <button 
                   onClick={handleSave}
                   disabled={loading}
                   className="w-full py-5 bg-white text-black font-black uppercase tracking-[0.2em] rounded-2xl hover:bg-purple-500 hover:text-white transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                >
                   {loading ? "Updating..." : (
                     <>
                        <Save className="w-5 h-5" /> Save Changes
                     </>
                   )}
                </button>
             </div>
          </div>
        </div>
      </div>
    </main>
  );
}
