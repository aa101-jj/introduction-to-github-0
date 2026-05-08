"use client";
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Hand, MousePointer2, MoveVertical, X, ArrowLeft } from "lucide-react";

interface GuideProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function GestureGuide({ isOpen, onClose }: GuideProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[10000] flex items-center justify-center p-6 bg-black/80 backdrop-blur-md"
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="bg-[#0a0a0a] border border-white/10 w-full max-w-2xl rounded-[3rem] overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.8)] relative"
          >
            <button 
              onClick={onClose}
              className="absolute top-8 right-8 text-white/20 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="p-10 md:p-14">
              <header className="mb-10 text-center">
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-purple-500 mb-2 block">Instruction Manual</span>
                <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter">AI Gesture Guide</h2>
                <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mt-2">Master the spatial interaction</p>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Scroll */}
                <div className="bg-white/5 border border-white/5 p-6 rounded-3xl flex items-start gap-4">
                  <div className="p-3 bg-purple-500/10 rounded-2xl">
                    <MoveVertical className="w-6 h-6 text-purple-500" />
                  </div>
                  <div>
                    <h3 className="font-black text-sm uppercase tracking-wider mb-1">Scroll</h3>
                    <p className="text-[10px] text-gray-500 font-bold uppercase leading-relaxed">
                      Keep your palm open and move your hand <span className="text-white">Up or Down</span> to scroll the page.
                    </p>
                  </div>
                </div>

                {/* Click */}
                <div className="bg-white/5 border border-white/5 p-6 rounded-3xl flex items-start gap-4">
                  <div className="p-3 bg-cyan-500/10 rounded-2xl">
                    <MousePointer2 className="w-6 h-6 text-cyan-500" />
                  </div>
                  <div>
                    <h3 className="font-black text-sm uppercase tracking-wider mb-1">Select / Click</h3>
                    <p className="text-[10px] text-gray-500 font-bold uppercase leading-relaxed">
                      Bring <span className="text-white">Thumb and Index</span> together (Pinch) over any element to click it.
                    </p>
                  </div>
                </div>

                {/* Back */}
                <div className="bg-white/5 border border-white/5 p-6 rounded-3xl flex items-start gap-4">
                  <div className="p-3 bg-red-500/10 rounded-2xl">
                    <ArrowLeft className="w-6 h-6 text-red-500" />
                  </div>
                  <div>
                    <h3 className="font-black text-sm uppercase tracking-wider mb-1">Exit / Back</h3>
                    <p className="text-[10px] text-gray-500 font-bold uppercase leading-relaxed">
                       Pinch on the <span className="text-white">Fante Logo</span> or use the Sidebar to navigate back.
                    </p>
                  </div>
                </div>

                {/* Move Cursor */}
                <div className="bg-white/5 border border-white/5 p-6 rounded-3xl flex items-start gap-4">
                  <div className="p-3 bg-orange-500/10 rounded-2xl">
                    <Hand className="w-6 h-6 text-orange-500" />
                  </div>
                  <div>
                    <h3 className="font-black text-sm uppercase tracking-wider mb-1">Move Cursor</h3>
                    <p className="text-[10px] text-gray-500 font-bold uppercase leading-relaxed">
                      Move your hand <span className="text-white">Freely</span> to guide the laser dot cursor.
                    </p>
                  </div>
                </div>
              </div>

              <button
                onClick={onClose}
                className="w-full mt-12 bg-white text-black font-black py-5 rounded-2xl uppercase tracking-[0.3em] text-xs hover:bg-purple-600 hover:text-white transition-all shadow-xl active:scale-95"
              >
                I Understand, Initialize
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
