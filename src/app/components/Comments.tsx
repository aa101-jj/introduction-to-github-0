"use client";
import React, { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import Image from "next/image";
import { MessageSquare, Send, Trash2 } from "lucide-react";

interface CommentProps {
  mediaId: string;
  chapterNumber?: number;
}

export default function Comments({ mediaId, chapterNumber }: CommentProps) {
  const { data: session } = useSession();
  const [comments, setComments] = useState<any[]>([]);
  const [newComment, setNewComment] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchComments();
  }, [mediaId, chapterNumber]);

  const fetchComments = async () => {
    const res = await fetch(`/api/comments?mediaId=${mediaId}${chapterNumber ? `&chapterNumber=${chapterNumber}` : ""}`);
    const data = await res.json();
    if (Array.isArray(data)) setComments(data);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || !session) return;

    setLoading(true);
    try {
      const res = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mediaId,
          chapterNumber,
          text: newComment,
        }),
      });

      if (res.ok) {
        setNewComment("");
        fetchComments();
      }
    } catch (error) {
      console.error("Comment error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-12 space-y-8 bg-white/5 p-8 rounded-3xl border border-white/10">
      <div className="flex items-center gap-4 mb-6">
        <MessageSquare className="w-6 h-6 text-purple-500" />
        <h2 className="text-xl font-black uppercase tracking-tighter text-white">Comments</h2>
      </div>

      {session ? (
        <form onSubmit={handleSubmit} className="flex gap-4">
          <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 border border-white/10">
            <Image 
              src={session.user?.image || "https://api.dicebear.com/7.x/avataaars/svg"} 
              alt="Me" 
              width={40} 
              height={40} 
            />
          </div>
          <div className="flex-grow relative">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Join the discussion..."
              className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 text-sm text-white placeholder-white/20 focus:outline-none focus:border-purple-500 transition-all resize-none h-24"
            />
            <button
              disabled={loading}
              type="submit"
              className="absolute bottom-4 right-4 p-2 bg-purple-500 text-black rounded-lg hover:bg-white transition-all disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </form>
      ) : (
        <div className="p-6 bg-black/40 border border-white/5 rounded-2xl text-center">
          <p className="text-white/40 text-sm font-bold uppercase tracking-widest">
            Please login to join the discussion
          </p>
        </div>
      )}

      <div className="space-y-6">
        {comments.map((comment) => (
          <div key={comment._id} className="flex gap-4 group animate-in fade-in slide-in-from-top-2">
            <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 border border-white/10">
              <Image 
                src={comment.userId?.image || "https://api.dicebear.com/7.x/avataaars/svg"} 
                alt="User" 
                width={40} 
                height={40} 
              />
            </div>
            <div className="flex-grow">
              <div className="flex items-center gap-3 mb-1">
                <span className="text-sm font-black text-white">{comment.userId?.username || "Ghost"}</span>
                <span className="text-[10px] text-white/20 uppercase font-bold tracking-widest">
                  {new Date(comment.createdAt).toLocaleDateString()}
                </span>
              </div>
              <p className="text-sm text-white/70 leading-relaxed bg-black/20 p-4 rounded-2xl rounded-tl-none border border-white/5">
                {comment.text}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
