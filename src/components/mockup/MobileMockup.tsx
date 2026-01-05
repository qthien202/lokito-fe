"use client";

import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
  useSpring,
} from "framer-motion";
import {
  Plus,
  MessageSquare,
  Search,
  User,
  Home as HomeIcon,
  Bell,
  Star,
  Zap,
  Shield,
  Activity,
  Cpu,
  Fingerprint,
  Radio,
  Share2,
  Music,
  Pause,
  Play,
  SkipBack,
  SkipForward,
} from "lucide-react";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";

interface MockupProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  lang: "vi" | "en";
}

export default function MobileMockup({
  activeTab,
  setActiveTab,
  lang,
}: MockupProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isIslandExpanded, setIsIslandExpanded] = useState(false);

  const springConfig = { stiffness: 100, damping: 30 };
  const rotateX = useSpring(
    useTransform(y, [-400, 400], [25, -25]),
    springConfig
  );
  const rotateY = useSpring(
    useTransform(x, [-400, 400], [-25, 25]),
    springConfig
  );

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(e.clientX - centerX);
    y.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const t = {
    vi: {
      home: { title: "TRANG CHỦ", desc: "KHÁM PHÁ MA TRẬN" },
      search: { title: "TRUY XUẤT", desc: "TÌM KIẾM DỮ LIỆU" },
      chat: { title: "KẾT NỐI", desc: "MÃ HÓA NEURAL" },
      profile: { title: "DANH TÍNH", desc: "HỒ SƠ CÁ NHÂN" },
    },
    en: {
      home: { title: "UNIVERSE", desc: "CORE FEED ACTIVE" },
      search: { title: "RETRIEVE", desc: "DATA MINING" },
      chat: { title: "NEURAL", desc: "ENCRYPTED SYNC" },
      profile: { title: "ENTITY", desc: "USER PROFILE" },
    },
  }[lang];

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative perspective-3000 w-full max-w-[700px] flex items-center justify-center p-32"
    >
      {/* 1. Holographic Atmospheric Orbs */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        {[1, 2, 3, 4].map((i) => (
          <motion.div
            key={`orb-${i}`}
            animate={{
              x: [0, Math.random() * 100 - 50, 0],
              y: [0, Math.random() * 100 - 50, 0],
              opacity: [0.1, 0.4, 0.1],
              scale: [1, 1.5, 1],
            }}
            transition={{ duration: 5 + i * 2, repeat: Infinity }}
            className="absolute w-64 h-64 blur-[100px] rounded-full bg-primary/20"
            style={{ top: `${20 * i}%`, left: `${15 * i}%` }}
          />
        ))}
      </div>

      {/* 2. Floating Futuristic HUD Elements */}
      <AnimatePresence>
        <motion.div
          key="floating-biometic"
          initial={{ opacity: 0, x: -300 }}
          animate={{ opacity: 1, x: -180, y: [0, 40, 0], z: 400 }}
          transition={{ y: { duration: 6, repeat: Infinity } }}
          className="absolute top-20 left-0 glass-card p-8 flex flex-col items-center gap-5 z-50 border-primary/40 w-64 shadow-glow-primary pointer-events-none"
        >
          <div className="w-20 h-20 rounded-full border-2 border-primary/20 flex items-center justify-center relative">
            <Fingerprint className="text-primary animate-pulse" size={40} />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 border-t-2 border-primary rounded-full"
            />
          </div>
          <div className="text-center">
            <div className="text-[12px] font-black uppercase tracking-[0.5em] text-primary">
              Identity Secure
            </div>
            <div className="text-xs font-bold opacity-40">
              Scanning Neural Key...
            </div>
          </div>
        </motion.div>

        <motion.div
          key="floating-wave"
          initial={{ opacity: 0, x: 300 }}
          animate={{ opacity: 1, x: 200, y: [-40, 0, -40], z: 500 }}
          transition={{ y: { duration: 5, repeat: Infinity } }}
          className="absolute bottom-40 right-0 glass-card p-8 z-50 border-accent/40 w-64 flex flex-col items-center gap-6 pointer-events-none overflow-hidden"
        >
          <div className="flex items-end gap-1 h-12">
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                animate={{ height: isMusicPlaying ? [10, 40, 10] : 10 }}
                transition={{ duration: 0.5 + i * 0.1, repeat: Infinity }}
                className="w-1.5 bg-accent rounded-full"
              />
            ))}
          </div>
          <div className="text-center">
            <span className="text-[12px] font-black uppercase tracking-[0.4em] text-accent">
              Frequency
            </span>
            <div className="text-2xl font-black font-heading text-glow">
              914.2 MHZ
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* 3. Main Device Body */}
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        animate={{
          y: [-25, 25, -25],
          rotateZ: [-2, 2, -2],
        }}
        transition={{
          y: { duration: 10, repeat: Infinity, ease: "easeInOut" },
          rotateZ: { duration: 18, repeat: Infinity, ease: "easeInOut" },
        }}
        className="relative w-[380px] h-[780px] bg-background border-[16px] border-foreground/95 dark:border-white/10 rounded-[80px] shadow-[0_120px_250px_-50px_rgba(0,0,0,0.6)] dark:shadow-[0_120px_250px_-50px_rgba(0,0,0,1)] overflow-hidden flex flex-col z-10 scale-110"
      >
        <motion.div
          style={{ x, y, opacity: 0.3 }}
          className="absolute -inset-x-full -inset-y-full bg-linear-to-br from-white/60 via-transparent to-transparent pointer-events-none z-60 skew-x-12 mix-blend-overlay"
        />

        {/* INTERACTIVE NEURAL DYNAMIC ISLAND */}
        <motion.div
          onClick={(e) => {
            e.stopPropagation();
            setIsIslandExpanded(!isIslandExpanded);
            if (!isMusicPlaying && !isIslandExpanded) setIsMusicPlaying(true);
          }}
          layout
          initial={{ width: 160, height: 40 }}
          animate={{
            width: isIslandExpanded ? 320 : 160,
            height: isIslandExpanded ? 80 : 40,
            y: isIslandExpanded ? 10 : 0,
          }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="absolute top-2 left-1/2 -translate-x-1/2 bg-black rounded-[28px] z-70 flex items-center justify-between px-5 cursor-pointer border border-white/5 overflow-hidden"
        >
          {!isIslandExpanded ? (
            <>
              <div className="flex gap-2">
                <div
                  className={`w-1.5 h-1.5 rounded-full ${
                    isMusicPlaying ? "bg-primary" : "bg-green-500"
                  } animate-pulse`}
                />
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse delay-75" />
              </div>
              <div className="flex items-center gap-3">
                {isMusicPlaying && (
                  <div className="flex items-end gap-0.5 h-3">
                    {[...Array(3)].map((_, i) => (
                      <motion.div
                        key={i}
                        animate={{ height: [2, 10, 2] }}
                        transition={{
                          duration: 0.5 + i * 0.1,
                          repeat: Infinity,
                        }}
                        className="w-0.5 bg-primary"
                      />
                    ))}
                  </div>
                )}
                <Radio size={12} className="text-white/40 animate-pulse" />
                <div className="w-3 h-3 rounded-full bg-blue-600 shadow-[0_0_20px_#3b82f6]" />
              </div>
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="w-full h-full flex items-center justify-between gap-4 py-2"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-linear-to-br from-primary to-accent rounded-xl flex items-center justify-center text-white shadow-glow-primary">
                  <Music size={24} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-black text-white leading-none">
                    NEURAL BEATS
                  </span>
                  <span className="text-[8px] font-bold text-white/40 uppercase tracking-widest">
                    LOKITO ENGINE v10
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <SkipBack
                  size={18}
                  className="text-white/60 hover:text-white transition-colors"
                />
                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsMusicPlaying(!isMusicPlaying);
                  }}
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
                >
                  {isMusicPlaying ? (
                    <Pause size={20} className="text-white" />
                  ) : (
                    <Play size={20} className="text-white ml-1" />
                  )}
                </div>
                <SkipForward
                  size={18}
                  className="text-white/60 hover:text-white transition-colors"
                />
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* OS INTERFACE */}
        <div className="flex-1 flex flex-col h-full bg-background relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{
                opacity: 0,
                filter: "blur(40px)",
                scale: 0.6,
                rotateX: 60,
                translateZ: -300,
              }}
              animate={{
                opacity: 1,
                filter: "blur(0px)",
                scale: 1,
                rotateX: 0,
                translateZ: 0,
              }}
              exit={{
                opacity: 0,
                filter: "blur(40px)",
                scale: 1.4,
                rotateX: -60,
                translateZ: 300,
              }}
              transition={{
                duration: 1,
                type: "spring",
                damping: 15,
                stiffness: 80,
              }}
              className="flex-1 h-full flex flex-col pt-20 pb-28 px-8 overflow-y-auto scrollbar-hide perspective-2000"
            >
              <div className="mb-14 space-y-2">
                <motion.h2
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  className="text-6xl font-black font-heading italic tracking-tighter leading-none text-foreground"
                >
                  {t[activeTab].title}
                </motion.h2>
                <motion.p
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 0.4 }}
                  transition={{ delay: 0.1 }}
                  className="text-[10px] font-black uppercase tracking-[0.5em] text-foreground"
                >
                  {t[activeTab].desc}
                </motion.p>
              </div>

              {activeTab === "home" && (
                <div className="space-y-12">
                  {[1, 2].map((i) => (
                    <motion.div
                      key={`post-${i}`}
                      whileHover={{ scale: 1.05, translateZ: 30 }}
                      className="glass-card p-7 space-y-6 border-foreground/5 dark:border-white/5 shadow-3xl relative group preserve-3d"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-5">
                          <div className="w-14 h-14 rounded-2xl bg-linear-to-br from-primary to-accent p-0.5 shadow-glow-primary">
                            <div className="w-full h-full bg-background rounded-[14px] flex items-center justify-center font-black text-foreground">
                              L
                            </div>
                          </div>
                          <div className="text-sm font-black italic text-foreground">
                            NeuralNode_{i}
                          </div>
                        </div>
                        <Share2
                          size={18}
                          className="text-foreground opacity-20 hover:opacity-100 transition-opacity cursor-pointer"
                        />
                      </div>
                      <div className="aspect-square bg-foreground/5 dark:bg-white/5 rounded-[40px] overflow-hidden relative border border-white/5">
                        <Image
                          src="/hero.png"
                          alt="post"
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-2000"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-7">
                          <p className="text-sm font-medium italic text-white/90 leading-snug">
                            Visualizing the 2026 digital ecosystem.
                            #FutureReality #Lokito
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}

              {activeTab === "search" && (
                <div className="space-y-10 flex flex-col h-full">
                  <div className="h-20 bg-foreground/5 dark:bg-white/5 border-4 border-primary/30 rounded-[32px] px-8 flex items-center gap-6 group focus-within:border-primary shadow-inner transition-all">
                    <Search size={24} className="text-foreground opacity-40" />
                    <span className="text-lg font-black opacity-30 italic capitalize text-foreground">
                      Search...
                    </span>
                  </div>
                  <div className="flex-1 grid grid-cols-2 gap-5">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                      <motion.div
                        key={`grid-${i}`}
                        whileHover={{ y: -10, scale: 1.05, translateZ: 50 }}
                        className="aspect-square glass-card rounded-[40px] border-foreground/5 dark:border-white/5 p-6 flex flex-col justify-end relative overflow-hidden group shadow-2xl transition-all"
                      >
                        <div className="absolute inset-0 bg-linear-to-br from-primary/20 to-transparent group-hover:opacity-100 opacity-0 transition-opacity" />
                        <Zap
                          size={24}
                          className="text-primary absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-all scale-0 group-hover:scale-100"
                        />
                        <div className="relative z-10 space-y-2">
                          <span className="text-[11px] font-black uppercase tracking-[0.3em] text-primary">
                            ENTITY_0{i}
                          </span>
                          <div className="text-sm font-black italic text-foreground">
                            Matrix Retrieval
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "chat" && (
                <div className="space-y-6">
                  {[1, 2, 3, 4, 5, 6, 7].map((i) => (
                    <motion.div
                      key={`chat-${i}`}
                      whileHover={{ x: 15, scale: 1.02, translateZ: 40 }}
                      className="flex items-center gap-6 p-6 glass rounded-[44px] border-foreground/5 dark:border-white/5 group relative overflow-hidden transition-all hover:bg-white/5"
                    >
                      <div className="w-16 h-16 rounded-[24px] bg-linear-to-br from-primary to-accent flex items-center justify-center text-white font-black text-2xl shadow-xl">
                        L
                      </div>
                      <div className="flex-1 space-y-1">
                        <div className="text-base font-black flex justify-between text-foreground">
                          NeuralMember_{i}
                          <span className="text-[10px] opacity-30 font-black uppercase">
                            SYNCED
                          </span>
                        </div>
                        <div className="text-xs opacity-40 font-medium italic truncate text-foreground">
                          Deciphering neural pulse...
                        </div>
                      </div>
                      <div className="w-4 h-4 rounded-full bg-primary shadow-glow-primary animate-pulse" />
                    </motion.div>
                  ))}
                </div>
              )}

              {activeTab === "profile" && (
                <div className="space-y-16 text-center flex flex-col items-center">
                  <div className="relative">
                    <motion.div
                      animate={{ rotate: -360 }}
                      transition={{
                        duration: 15,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="absolute -inset-10 border-2 border-dashed border-primary/20 rounded-full"
                    />
                    <div className="w-48 h-48 rounded-[64px] bg-linear-to-br from-primary via-accent to-primary p-2 shadow-glow-primary hover:rotate-12 transition-transform duration-700">
                      <div className="w-full h-full bg-background rounded-[60px] flex items-center justify-center font-black text-7xl italic text-foreground">
                        QT
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <h2 className="text-5xl font-black font-heading italic tracking-tighter text-foreground">
                      Quang Thien
                    </h2>
                    <span className="text-xs font-black opacity-30 uppercase tracking-[0.8em] bg-foreground/5 dark:bg-white/5 px-6 py-2 rounded-full border border-white/5 text-foreground">
                      Neural Architect
                    </span>
                  </div>
                  <div className="grid grid-cols-3 w-full gap-10 bg-foreground/5 dark:bg-white/5 p-10 rounded-[48px] border border-white/5 shadow-2xl">
                    {["Rank", "Nexus", "Nodes"].map((label, i) => (
                      <div
                        key={`stat-${i}`}
                        className="space-y-3 group cursor-default"
                      >
                        <div className="text-4xl font-black font-heading text-glow group-hover:scale-110 transition-transform tracking-tighter italic text-foreground">
                          {[99, "2.4K", 156][i]}
                        </div>
                        <div className="text-[10px] font-black uppercase opacity-40 tracking-widest text-foreground">
                          {label}
                        </div>
                      </div>
                    ))}
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05, translateY: -5 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full btn-cinematic py-7 text-sm font-black tracking-[0.5em]"
                  >
                    RE-ESTABLISH LINK
                  </motion.button>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* OS DOCK */}
          <div className="absolute bottom-10 left-6 right-6 h-24 glass rounded-[48px] border-foreground/10 dark:border-white/10 flex items-center justify-around px-4 z-60 shadow-3xl">
            {["home", "search", "chat", "profile"].map((id, i) => {
              const Icon = [HomeIcon, Search, MessageSquare, User][i];
              return (
                <button
                  key={`os-dock-${id}`}
                  onClick={() => setActiveTab(id)}
                  className="relative p-7 group flex flex-col items-center justify-center"
                >
                  <AnimatePresence>
                    {activeTab === id && (
                      <motion.div
                        layoutId="dock-glow"
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        className="absolute inset-0 bg-primary/25 blur-2xl rounded-full -z-10"
                      />
                    )}
                  </AnimatePresence>
                  <Icon
                    size={32}
                    className={
                      activeTab === id
                        ? "text-primary shadow-glow-primary scale-125"
                        : "text-foreground/30 dark:text-white/30 group-hover:text-primary transition-all"
                    }
                  />
                </button>
              );
            })}
          </div>

          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-40 h-2 bg-foreground/10 dark:bg-white/10 rounded-full" />
        </div>
      </motion.div>

      {/* Nebula Particles */}
      {[...Array(24)].map((_, i) => (
        <motion.div
          key={`pixel-nebula-${i}`}
          animate={{
            y: [-100, 100, -100],
            x: [-100, 100, -100],
            opacity: [0.1, 0.4, 0.1],
            scale: [0.5, 1.5, 0.5],
          }}
          transition={{
            duration: 10 + Math.random() * 20,
            repeat: Infinity,
            delay: i * 0.3,
          }}
          className="absolute w-1.5 h-1.5 bg-primary/40 blur-[3px] rounded-full -z-10"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
        />
      ))}
    </div>
  );
}
