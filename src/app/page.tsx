"use client";
import React, { useEffect, useRef, useState, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, Float, ContactShadows, Environment } from "@react-three/drei";
import { HandLandmarker, FilesetResolver } from "@mediapipe/tasks-vision";
import * as THREE from "three";
import { motion, AnimatePresence } from "framer-motion";
import { Layers, HelpCircle, Zap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import GestureGuide from "./components/GestureGuide";
import { useLanguage } from "./context/LanguageContext";

function MyBotCharacter({ handPos, isJumpscare }: { handPos: { x: number, y: number }, isJumpscare: boolean }) {
  const { scene } = useGLTF("/Hitem3d-1777498020552.glb");
  const modelRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!modelRef.current) return;
    const scrollProgress = Math.min(window.scrollY / (window.innerHeight || 1), 1);
    const isMobile = window.innerWidth < 768;

    let tX = (handPos.x - 0.5) * 5 + (isJumpscare ? 0 : -4.5);
    let tY = isMobile ? -2 : 0;
    let tZ = 0;
    let scale = isMobile ? 2.5 : 4.5;
    
    if (isJumpscare) {
        tX = 0;
        tY = isMobile ? -1 : 1; // Center the face
        tZ = 6; // Very close to camera
        scale = isMobile ? 8 : 12; // Massive scale
    } else if (scrollProgress > 0.1) {
        const t = (scrollProgress - 0.1) / 0.7;
        tX = THREE.MathUtils.lerp(isMobile ? 0 : 4, isMobile ? 0 : -4.5, t);
        tY = THREE.MathUtils.lerp(isMobile ? -2 : 0, isMobile ? 0 : 3, t);
    }

    const targetPos = new THREE.Vector3(tX, tY, tZ);
    modelRef.current.position.lerp(targetPos, isJumpscare ? 0.2 : 0.1);
    
    const targetScale = new THREE.Vector3(scale, scale, scale);
    modelRef.current.scale.lerp(targetScale, 0.1);

    if (isJumpscare) {
        modelRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 20) * 0.1;
        modelRef.current.rotation.y = Math.cos(state.clock.elapsedTime * 20) * 0.1;
    } else {
        modelRef.current.rotation.x = (handPos.y - 0.5) * 0.4;
        modelRef.current.rotation.y = (handPos.x - 0.5) * 0.8;
    }
  });

  return <primitive object={scene} ref={modelRef} scale={1} />;
}

export default function Home() {
  const { t } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [handPos, setHandPos] = useState({ x: 0.5, y: 0.5 });
  const [gestureStatus, setStatus] = useState("OFFLINE");
  const [uploadedMedia, setUploadedMedia] = useState<any[]>([]);
  const [isGuideOpen, setGuideOpen] = useState(false);
  const [isJumpscare, setJumpscare] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem("fante_guide_seen")) setGuideOpen(true);
    fetch("/api/media")
      .then((res) => res.json())
      .then((data) => { if (Array.isArray(data)) setUploadedMedia(data); })
      .catch(() => {});

    // Surprise "Nexus Glitch" trigger
    const triggerJumpscare = () => {
        setJumpscare(true);
        setTimeout(() => setJumpscare(false), 3000); // Stay for 3 seconds
    };

    // First surprise after 8 seconds
    const initialTimer = setTimeout(triggerJumpscare, 8000);
    
    // Random repetitions every 40-70 seconds
    const interval = setInterval(() => {
        if (Math.random() > 0.5) triggerJumpscare();
    }, 45000);

    let landmarker: any;
    let animId: any;
    let prevY = 0;

    const initAI = async () => {
      try {
        const vision = await FilesetResolver.forVisionTasks("https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/wasm");
        landmarker = await HandLandmarker.createFromOptions(vision, {
          baseOptions: { modelAssetPath: "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task", delegate: "GPU" },
          runningMode: "VIDEO",
          numHands: 1
        });
        setStatus("READY");
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.onloadedmetadata = () => {
            videoRef.current?.play();
            const loop = () => {
              if (videoRef.current && landmarker && videoRef.current.readyState >= 2) {
                const res = landmarker.detectForVideo(videoRef.current, performance.now());
                if (res.landmarks && res.landmarks[0]) {
                  const hand = res.landmarks[0];
                  const wrist = hand[0];
                  const nX = 1 - wrist.x;
                  const nY = wrist.y;
                  setHandPos({ x: nX, y: nY });
                  const dist = Math.sqrt(Math.pow(hand[4].x - hand[8].x, 2) + Math.pow(hand[4].y - hand[8].y, 2));
                  if (dist < 0.05) {
                    setStatus("CLICK");
                    const el = document.elementFromPoint(nX * window.innerWidth, nY * window.innerHeight);
                    if (el instanceof HTMLElement) el.click();
                  } else {
                    const dY = wrist.y - prevY;
                    if (prevY !== 0 && Math.abs(dY) > 0.005 && dist > 0.1) window.scrollBy(0, dY * 4000);
                    setStatus("ACTIVE");
                  }
                  prevY = wrist.y;
                } else {
                  prevY = 0;
                  setStatus("SCANNING");
                }
              }
              animId = requestAnimationFrame(loop);
            };
            loop();
          };
        }
      } catch (e) { setStatus("ERROR"); }
    };

    initAI();
    return () => {
      if (animId) cancelAnimationFrame(animId);
      if (landmarker) landmarker.close();
    };
  }, []);

  const closeGuide = () => {
    setGuideOpen(false);
    localStorage.setItem("fante_guide_seen", "true");
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-purple-500/30 overflow-x-hidden font-sans">
      <GestureGuide isOpen={isGuideOpen} onClose={closeGuide} />
      
      <button onClick={() => setGuideOpen(true)} className="fixed bottom-10 left-10 z-[100] p-4 bg-white/10 backdrop-blur-md rounded-full border border-white/10 hover:bg-white/20 transition-all">
        <HelpCircle className="w-6 h-6 text-purple-400" />
      </button>

      <div className="fixed inset-0 z-0 pointer-events-none opacity-60">
        <Canvas camera={{ position: [0, 0, 10], fov: 38 }}>
          <ambientLight intensity={1.2} />
          <pointLight position={[10, 10, 10]} intensity={2.5} />
          <pointLight position={[-10, 5, 5]} intensity={1.5} color="#a855f7" />
          <Suspense fallback={null}>
            <Float speed={3} rotationIntensity={0.8} floatIntensity={1}>
              <MyBotCharacter handPos={handPos} isJumpscare={isJumpscare} />
            </Float>
            <Environment preset="night" />
            <ContactShadows opacity={isJumpscare ? 0 : 0.6} scale={20} blur={2.5} />
          </Suspense>
        </Canvas>
      </div>

      <AnimatePresence>
        {isJumpscare && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1000] pointer-events-none bg-purple-500/10 mix-blend-overlay backdrop-blur-[2px]"
          >
            <div className="absolute inset-0 animate-[pulse_0.1s_infinite] bg-white/5" />
            <div className="absolute top-0 left-0 w-full h-1 bg-cyan-400 animate-[bounce_0.2s_infinite] opacity-50" />
            <div className="absolute bottom-0 left-0 w-full h-1 bg-purple-500 animate-[bounce_0.3s_infinite] opacity-50" />
          </motion.div>
        )}
      </AnimatePresence>

      {(gestureStatus === "ACTIVE" || gestureStatus === "CLICK") && (
        <div 
          className={`fixed w-6 h-6 rounded-full border-2 border-white/50 z-[9999] pointer-events-none ${gestureStatus === "CLICK" ? "scale-50 bg-white" : "scale-100 bg-purple-500/30"}`} 
          style={{ left: `${handPos.x * 100}%`, top: `${handPos.y * 100}%`, transition: "all 0.05s linear" }} 
        />
      )}

      <div className="fixed top-28 left-4 md:left-10 p-4 bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl z-[100] flex items-center gap-3">
        <div className={`w-2 h-2 rounded-full ${gestureStatus === "CLICK" ? "bg-white animate-ping" : "bg-purple-500"}`} />
        <div className="text-[10px] font-black uppercase tracking-widest text-white/80">{t("ai_status")}: {t(`ai_${gestureStatus.toLowerCase()}`)}</div>
      </div>

      <section className="relative h-screen flex flex-col items-center justify-center md:items-start px-6 md:px-20 z-10 pointer-events-none">
        <div className="w-full md:max-w-3xl pointer-events-auto">
          <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 relative">
                <Image src="/logo.png" alt="Logo" fill className="object-contain" />
              </div>
              <div className="w-px h-12 bg-white/10 hidden md:block" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-purple-500">{t("official_platform")}</span>
          </div>
          <h1 className="text-6xl md:text-9xl font-black uppercase mb-6 tracking-tighter leading-none">
            {t("hero_title").split(" ")[0]} <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-400">{t("hero_title").split(" ")[1]}</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-lg mb-12 uppercase font-medium tracking-wide">
            {t("hero_subtitle")}
          </p>
          <a href="#latest" className="inline-flex items-center px-12 py-5 bg-white text-black font-black uppercase tracking-[0.3em] rounded-full hover:bg-purple-500 hover:text-white transition-all shadow-2xl">
            {t("enter_nexus")}
          </a>
        </div>
      </section>

      <section id="latest" className="relative bg-black z-10 px-6 md:px-20 py-32 border-t border-white/5 space-y-32">
        {["Anime", "Manga", "Manhwa"].map((type) => {
          const filtered = uploadedMedia.filter((item: any) => item.type === type);
          if (filtered.length === 0) return null;

          return (
            <div key={type} className="space-y-12">
              <div className="flex items-center gap-4 mb-4">
                  <img src="/logo.png" alt="Logo" className="w-12 h-12 object-contain" />
                  <span className="text-white/20 text-4xl font-light">|</span>
                  <h2 className="text-4xl md:text-8xl font-black italic uppercase tracking-tighter text-white">
                      Fante
                  </h2>
              </div>
              <div className="flex justify-between items-end">
                <div>
                  <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter flex items-center gap-4">
                    <img src="/logo.png" className="w-10 h-10 object-contain" />
                    {t(`nav_${type.toLowerCase()}`)} <span className="text-white/20">{t("archive")}</span>
                  </h2>
                  <p className="text-white/40 text-[10px] font-bold uppercase tracking-[0.5em] mt-2">
                    Syncing {type} Data Streams...
                  </p>
                </div>
                <Link href={`/${type.toLowerCase()}`} className="text-[10px] font-black uppercase tracking-widest text-purple-400 hover:text-white transition-colors border-b border-purple-500/30 pb-1">
                  View All Hubs
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {filtered.map((item: any) => (
                  <Link key={item._id} href={`/details/${item._id}`} className="group relative bg-[#0a0a0a] rounded-[2rem] overflow-hidden border border-white/5 hover:border-purple-500/50 transition-all duration-500 hover:-translate-y-2">
                    <div className="aspect-[3/4.5] overflow-hidden">
                      {item.thumbnailUrl ? (
                        <img src={item.thumbnailUrl} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt={item.title} />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gray-900/50"><Layers className="w-12 h-12 text-white/5" /></div>
                      )}
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent transition-opacity duration-500" />
                    <div className="absolute bottom-0 p-8 w-full transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                      <div className="text-[10px] font-black uppercase tracking-[0.2em] text-purple-400 mb-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        Episode {item.number}
                      </div>
                      <h3 className="font-black text-2xl uppercase text-white leading-tight">{item.title}</h3>
                      <div className="h-1 w-0 bg-purple-500 mt-4 group-hover:w-full transition-all duration-700" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}

        {uploadedMedia.length === 0 && (
          <div className="py-40 text-center flex flex-col items-center gap-6 opacity-20">
            <Layers className="w-20 h-20" />
            <div className="text-4xl md:text-7xl font-black uppercase tracking-tighter">No Media Detected</div>
          </div>
        )}
      </section>

      <video ref={videoRef} playsInline className="fixed bottom-10 right-10 w-48 h-32 rounded-3xl border-2 border-white/10 object-cover opacity-60 scale-x-[-1] z-50 shadow-2xl grayscale contrast-125" />
    </div>
  );
}
