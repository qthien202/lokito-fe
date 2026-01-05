"use client";

import {
  motion,
  AnimatePresence,
  useTransform,
  useSpring,
  MotionValue,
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
  Orbit,
  Globe,
  Binary,
  Terminal,
} from "lucide-react";
import Image from "next/image";
import { useState, useRef, useEffect, useMemo } from "react";

interface MockupProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  lang: "vi" | "en";
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
}

interface TabContent {
  title: string;
  desc: string;
}

interface Translations {
  [key: string]: {
    [key: string]: TabContent;
  };
}

export default function MobileMockup({
  activeTab,
  setActiveTab,
  lang,
  mouseX,
  mouseY,
}: MockupProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isIslandExpanded, setIsIslandExpanded] = useState(false);

  // STABLE RANDOM VALUES (Memoized once at mount to prevent flickering)
  const nebulaStats = useMemo(
    () =>
      Array.from({ length: 6 }).map((_, i) => ({
        top: `${15 * i}%`,
        left: `${(i * 15) % 80}%`,
        duration: 10 + i * 5,
        delay: i * 0.5,
        distX: Math.random() * 200 - 100,
        distY: Math.random() * 200 - 100,
      })),
    []
  );

  const pixelStats = useMemo(
    () =>
      Array.from({ length: 40 }).map((_, i) => ({
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        duration: 8 + Math.random() * 15,
        delay: i * 0.2,
        distX: Math.random() * 300 - 150,
        distY: Math.random() * 300 - 150,
      })),
    []
  );

  const springConfig = { stiffness: 100, damping: 30 };
  const rotateX = useSpring(
    useTransform(mouseY, [-1, 1], [15, -15]),
    springConfig
  );
  const rotateY = useSpring(
    useTransform(mouseX, [-1, 1], [-15, 15]),
    springConfig
  );

  const t: Translations = {
    vi: {
      home: { title: "UNIVERSAL", desc: "TRUY XUẤT MA TRẬN DỮ LIỆU" },
      search: { title: "RETRIEVAL", desc: "TÌM KIẾM NEURAL NODES" },
      chat: { title: "SYNC_LINK", desc: "MÃ HÓA ĐA TẦNG TUYỆT ĐỐI" },
      profile: { title: "IDENTITY", desc: "DANH TÍNH KỸ THUẬT SỐ" },
    },
    en: {
      home: { title: "UNIVERSAL", desc: "RETRIEVING MATRIX FEED" },
      search: { title: "RETRIEVAL", desc: "MINING NEURAL NODES" },
      chat: { title: "SYNC_LINK", desc: "MULTI-LAYER ENCRYPTION" },
      profile: { title: "IDENTITY", desc: "DIGITAL IDENTITY PROFILE" },
    },
  };

  const currentTab = t[lang][activeTab] || t[lang]["home"];

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-[700px] flex items-center justify-center p-32"
    >
      {/* 1. LAYER ONE: ATMOSPHERIC NEBULA (X100) */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div className="light-leak opacity-20" />
        {nebulaStats.map((p, i) => (
          <motion.div
            key={`mockup-nebula-stable-${i}`}
            animate={{
              x: [0, p.distX, 0],
              y: [0, p.distY, 0],
              opacity: [0.05, 0.2, 0.05],
              scale: [1, 2, 1],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
            }}
            className="absolute w-80 h-80 blur-[150px] rounded-full bg-primary/20 will-change-transform"
            style={{ top: p.top, left: p.left }}
          />
        ))}
      </div>

      {/* 2. LAYER TWO: HOLOGRAPHIC FLOATING MODULES (X100) */}
      <AnimatePresence>
        <motion.div
          key="floating-biometic-x100"
          initial={{ opacity: 0, x: -400, z: -200 }}
          animate={{ opacity: 1, x: -280, y: [0, 60, 0], z: 500, rotateY: 20 }}
          transition={{
            y: { duration: 8, repeat: Infinity, ease: "easeInOut" },
            duration: 1,
          }}
          className="absolute top-20 left-0 glass-card p-10 flex flex-col items-center gap-6 z-50 border-primary/40 w-72 shadow-glow-primary pointer-events-none overflow-hidden"
        >
          <div className="absolute inset-0 bg-primary/5 -z-10 animate-pulse" />
          <div className="w-24 h-24 rounded-full border-4 border-primary/20 flex items-center justify-center relative bg-background/50">
            <Fingerprint
              className="text-primary animate-pulse shadow-glow-primary"
              size={60}
            />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
              className="absolute inset-[-10px] border-t-4 border-primary rounded-full shadow-glow-primary"
            />
          </div>
          <div className="text-center space-y-2">
            <div className="text-[14px] font-black uppercase tracking-[0.5em] text-primary">
              Identity_Secure
            </div>
            <div className="text-xs font-black opacity-40 uppercase tracking-widest">
              Neural_Key_Verified
            </div>
          </div>
          <div className="w-full h-1 bg-primary/10 rounded-full overflow-hidden">
            <motion.div
              animate={{ x: ["-100%", "100%"] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="h-full w-1/2 bg-primary"
            />
          </div>
        </motion.div>

        <motion.div
          key="floating-wave-x100"
          initial={{ opacity: 0, x: 400, z: -200 }}
          animate={{
            opacity: 1,
            x: 280,
            y: [-60, 0, -60],
            z: 600,
            rotateY: -20,
          }}
          transition={{
            y: { duration: 7, repeat: Infinity, ease: "easeInOut" },
            duration: 1,
          }}
          className="absolute bottom-40 right-0 glass-card p-10 z-50 border-accent/40 w-72 flex flex-col items-center gap-10 pointer-events-none overflow-hidden"
        >
          <div className="flex items-end gap-1.5 h-20">
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={`vibe-x-${i}`}
                animate={{ height: isMusicPlaying ? [15, 60, 15] : 15 }}
                transition={{ duration: 0.4 + i * 0.05, repeat: Infinity }}
                className="w-2 bg-accent rounded-full shadow-glow-primary"
              />
            ))}
          </div>
          <div className="text-center space-y-2">
            <span className="text-[14px] font-black uppercase tracking-[0.5em] text-accent">
              Frequency_Pulse
            </span>
            <div className="text-4xl font-black font-heading text-glow italic">
              108.4_GHZ
            </div>
          </div>
          <div className="w-full flex justify-between opacity-20">
            <Radio size={20} />
            <Activity size={20} />
          </div>
        </motion.div>
      </AnimatePresence>

      {/* 3. LAYER THREE: TITAN DEVICE BODY (X100) */}
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        animate={{
          y: [-30, 30, -30],
          rotateZ: [-3, 3, -3],
        }}
        transition={{
          y: { duration: 12, repeat: Infinity, ease: "easeInOut" },
          rotateZ: { duration: 20, repeat: Infinity, ease: "easeInOut" },
        }}
        className="relative w-[420px] h-[860px] bg-background border-20 border-foreground/95 dark:border-white/10 rounded-[100px] shadow-[0_150px_350px_-50px_rgba(0,0,0,0.8)] dark:shadow-[0_150px_350px_-50px_rgba(0,0,0,1)] overflow-hidden flex flex-col z-10 scale-110"
      >
        {/* Dynamic Reflection Reflection */}
        <motion.div
          style={{
            x: useTransform(mouseX, [-1, 1], [-100, 100]),
            y: useTransform(mouseY, [-1, 1], [-100, 100]),
            opacity: 0.4,
          }}
          className="absolute -inset-x-full -inset-y-full bg-linear-to-br from-white/40 via-transparent to-transparent pointer-events-none z-60 skew-x-12 mix-blend-plus-lighter"
        />

        {/* NEURAL DYNAMIC ISLAND (X100) */}
        <motion.div
          onClick={(e) => {
            e.stopPropagation();
            setIsIslandExpanded(!isIslandExpanded);
            if (!isMusicPlaying && !isIslandExpanded) setIsMusicPlaying(true);
          }}
          layout
          initial={{ width: 180, height: 44 }}
          animate={{
            width: isIslandExpanded ? 360 : 180,
            height: isIslandExpanded ? 100 : 44,
            y: isIslandExpanded ? 15 : 0,
          }}
          transition={{ type: "spring", stiffness: 250, damping: 25 }}
          className="absolute top-3 left-1/2 -translate-x-1/2 bg-black rounded-[32px] z-70 flex items-center justify-between px-6 cursor-pointer border border-white/10 overflow-hidden shadow-2xl"
        >
          {!isIslandExpanded ? (
            <>
              <div className="flex gap-2.5">
                <div
                  className={`w-2 h-2 rounded-full ${
                    isMusicPlaying ? "bg-primary" : "bg-green-500"
                  } animate-pulse shadow-glow-primary`}
                />
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse delay-75 shadow-glow-primary" />
              </div>
              <div className="flex items-center gap-4">
                {isMusicPlaying && (
                  <div className="flex items-end gap-1 h-4">
                    {[...Array(5)].map((_, i) => (
                      <motion.div
                        key={`island-vibe-x-${i}`}
                        animate={{ height: [4, 16, 4] }}
                        transition={{
                          duration: 0.4 + i * 0.1,
                          repeat: Infinity,
                        }}
                        className="w-1 bg-primary rounded-full"
                      />
                    ))}
                  </div>
                )}
                <Terminal size={14} className="text-white/40 animate-pulse" />
                <div className="w-4 h-4 rounded-full bg-blue-600 shadow-[0_0_20px_#3b82f6]" />
              </div>
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full h-full flex items-center justify-between gap-6 py-4"
            >
              <div className="flex items-center gap-6">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="w-16 h-16 bg-linear-to-br from-primary via-accent to-primary rounded-2xl flex items-center justify-center text-white shadow-glow-primary"
                >
                  <Music size={32} />
                </motion.div>
                <div className="flex flex-col gap-1">
                  <span className="text-[12px] font-black text-white leading-none uppercase tracking-widest">
                    NEURAL_CORE_STREAM_v4
                  </span>
                  <span className="text-[10px] font-bold text-white/40 uppercase tracking-[0.4em]">
                    REALTIME_KERNEL_OS
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <SkipBack
                  size={24}
                  className="text-white/60 hover:text-white transition-colors cursor-pointer"
                />
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsMusicPlaying(!isMusicPlaying);
                  }}
                  className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-white/90 transition-colors shadow-2xl"
                >
                  {isMusicPlaying ? (
                    <Pause size={24} className="text-black" />
                  ) : (
                    <Play size={24} className="text-black ml-1" />
                  )}
                </motion.div>
                <SkipForward
                  size={24}
                  className="text-white/60 hover:text-white transition-colors cursor-pointer"
                />
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* 4. LAYER FOUR: NEURAL OS INTERFACE (X100) */}
        <div className="flex-1 flex flex-col h-full bg-background relative overflow-hidden">
          {/* Internal Background Neural Grid */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--foreground)_1px,transparent_1px),linear-gradient(to_bottom,var(--foreground)_1px,transparent_1px)] bg-size-[40px_40px]" />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{
                opacity: 0,
                filter: "blur(60px)",
                scale: 0.5,
                rotateX: 90,
                translateZ: -500,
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
                filter: "blur(60px)",
                scale: 1.5,
                rotateX: -90,
                translateZ: 500,
              }}
              transition={{
                duration: 1.2,
                type: "spring",
                damping: 18,
                stiffness: 90,
              }}
              className="flex-1 h-full flex flex-col pt-24 pb-32 px-10 overflow-y-auto scrollbar-hide perspective-2000"
            >
              <div className="mb-20 space-y-4">
                <motion.h2
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  className="text-7xl font-black font-heading italic tracking-tighter leading-none text-foreground uppercase"
                >
                  {currentTab.title}
                </motion.h2>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-1 bg-primary rounded-full shadow-glow-primary" />
                  <motion.p
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 0.4 }}
                    transition={{ delay: 0.1 }}
                    className="text-[12px] font-black uppercase tracking-[0.5em] text-foreground"
                  >
                    {currentTab.desc}
                  </motion.p>
                </div>
              </div>

              {activeTab === "home" && (
                <div className="space-y-16">
                  {[1, 2].map((i) => (
                    <motion.div
                      key={`post-x100-${i}`}
                      whileHover={{ scale: 1.05, translateZ: 50 }}
                      className="glass-card p-10 space-y-10 border-foreground/10 dark:border-white/10 shadow-3xl relative group preserve-3d bg-linear-to-br from-foreground/5 to-transparent"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-6">
                          <div className="w-16 h-16 rounded-[24px] bg-linear-to-br from-primary via-accent to-primary p-1 shadow-glow-primary group-hover:rotate-12 transition-transform">
                            <div className="w-full h-full bg-background rounded-[20px] flex items-center justify-center font-black text-foreground text-xl">
                              L
                            </div>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-lg font-black italic text-foreground leading-none">
                              NeuralNode_{i}
                            </span>
                            <span className="text-[10px] font-black uppercase opacity-20 tracking-widest mt-1">
                              Verified_Identity
                            </span>
                          </div>
                        </div>
                        <div className="flex gap-4 opacity-20 group-hover:opacity-100 transition-opacity">
                          <Share2
                            size={24}
                            className="hover:text-primary transition-colors cursor-pointer"
                          />
                          <Activity size={24} />
                        </div>
                      </div>
                      <div className="aspect-square bg-foreground/5 dark:bg-white/5 rounded-[60px] overflow-hidden relative border-8 border-white/5 group-hover:border-primary/20 transition-all duration-700 shadow-2xl">
                        <Image
                          src="/hero.png"
                          alt="post"
                          fill
                          className="object-cover group-hover:scale-125 transition-transform duration-3000"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                        <div className="absolute inset-x-0 bottom-0 p-10 space-y-4">
                          <div className="flex gap-2">
                            {[...Array(3)].map((_, j) => (
                              <div
                                key={j}
                                className="w-10 h-1 bg-primary rounded-full"
                              />
                            ))}
                          </div>
                          <p className="text-lg font-bold italic text-white/90 leading-tight tracking-tight">
                            Architecting the 2026 digital ecosystem. <br />
                            <span className="text-primary font-black">
                              #NEURAL_REVOLUTION
                            </span>
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}

              {activeTab === "search" && (
                <div className="space-y-16 flex flex-col h-full">
                  <div className="h-24 bg-foreground/5 dark:bg-white/5 border-4 border-primary/40 rounded-[40px] px-10 flex items-center gap-8 group focus-within:border-primary shadow-2xl transition-all relative overflow-hidden">
                    <div className="absolute inset-x-0 bottom-0 h-1 bg-primary/20 -translate-x-full group-hover:translate-x-0 transition-transform duration-1000" />
                    <Search size={32} className="text-primary" />
                    <span className="text-2xl font-black opacity-30 italic capitalize text-foreground tracking-tighter">
                      SEARCH_DATABASE...
                    </span>
                  </div>
                  <div className="flex-1 grid grid-cols-2 gap-10">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                      <motion.div
                        key={`grid-x100-${i}`}
                        whileHover={{
                          y: -15,
                          scale: 1.1,
                          translateZ: 100,
                          rotateY: 10,
                        }}
                        className="aspect-square glass-card rounded-[50px] border-foreground/10 dark:border-white/10 p-8 flex flex-col justify-end relative overflow-hidden group shadow-3xl transition-all bg-linear-to-tr from-foreground/5 to-transparent"
                      >
                        <div className="absolute inset-0 bg-linear-to-br from-primary/30 to-transparent group-hover:opacity-100 opacity-0 transition-opacity duration-700" />
                        <Binary
                          size={40}
                          className="text-primary absolute top-8 right-8 opacity-0 group-hover:opacity-100 transition-all scale-0 group-hover:scale-100 group-hover:rotate-12"
                        />
                        <div className="relative z-10 space-y-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-1 bg-primary rounded-full" />
                            <span className="text-[12px] font-black uppercase tracking-[0.4em] text-primary">
                              NODE_0{i}
                            </span>
                          </div>
                          <div className="text-xl font-black italic text-foreground tracking-tight leading-none uppercase">
                            RECAP_ENTITY
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "chat" && (
                <div className="space-y-10">
                  {[1, 2, 3, 4, 5, 6, 7].map((i) => (
                    <motion.div
                      key={`chat-x100-${i}`}
                      whileHover={{ x: 30, scale: 1.05, translateZ: 100 }}
                      className="flex items-center gap-8 p-8 glass rounded-[60px] border-foreground/10 dark:border-white/10 group relative overflow-hidden transition-all hover:bg-foreground/[0.03] shadow-2xl"
                    >
                      <div className="w-20 h-20 rounded-[30px] bg-linear-to-br from-primary via-accent to-primary flex items-center justify-center text-white font-black text-3xl shadow-glow-primary group-hover:rotate-12 transition-transform">
                        L
                      </div>
                      <div className="flex-1 space-y-2">
                        <div className="text-xl font-black flex justify-between text-foreground italic tracking-tight uppercase leading-none">
                          NeuralMember_{i}
                          <div className="flex gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                            <span className="text-[10px] opacity-30 font-black uppercase tracking-widest mt-1">
                              ONLINE
                            </span>
                          </div>
                        </div>
                        <div className="text-sm opacity-40 font-bold italic truncate text-foreground tracking-tighter">
                          INITIALIZING NEURAL BROADCAST PROTOCOL...
                        </div>
                      </div>
                      <div className="w-6 h-6 rounded-full bg-primary shadow-glow-primary animate-pulse" />
                    </motion.div>
                  ))}
                </div>
              )}

              {activeTab === "profile" && (
                <div className="space-y-20 text-center flex flex-col items-center">
                  <div className="relative group">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="absolute -inset-14 border-4 border-dashed border-primary/20 rounded-full group-hover:border-primary transition-colors"
                    />
                    <div className="w-56 h-56 rounded-[80px] bg-linear-to-br from-primary via-accent to-primary p-2 shadow-glow-primary hover:rotate-12 transition-transform duration-1000 cursor-pointer">
                      <div className="w-full h-full bg-background rounded-[76px] flex items-center justify-center font-black text-8xl italic text-foreground select-none">
                        QT
                      </div>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <h2 className="text-7xl font-black font-heading italic tracking-tighter text-foreground uppercase leading-none text-glow">
                      Quang Thien
                    </h2>
                    <div className="flex items-center justify-center gap-6">
                      <div className="w-12 h-px bg-primary opacity-20" />
                      <span className="text-sm font-black opacity-40 uppercase tracking-[1em] bg-foreground/5 dark:bg-white/5 px-10 py-3 rounded-full border border-white/10 text-foreground">
                        Neural_Lead
                      </span>
                      <div className="w-12 h-px bg-primary opacity-20" />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 w-full gap-12 bg-foreground/5 dark:bg-white/5 p-12 rounded-[60px] border-4 border-white/5 shadow-3xl">
                    {["Rank", "Nexus", "Nodes"].map((label, i) => (
                      <div
                        key={`profile-stat-x100-${i}`}
                        className="space-y-4 group cursor-default"
                      >
                        <div className="text-5xl font-black font-heading text-glow group-hover:scale-125 transition-transform tracking-tight italic text-foreground leading-none">
                          {[99, "2.4K", 156][i]}
                        </div>
                        <div className="text-[11px] font-black uppercase opacity-30 tracking-[0.4em] text-foreground">
                          {label}
                        </div>
                      </div>
                    ))}
                  </div>
                  <motion.button
                    whileHover={{
                      scale: 1.1,
                      translateY: -10,
                      boxShadow: "0 30px 60px -10px rgba(59, 130, 246, 0.5)",
                    }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full btn-cinematic h-24 text-base font-black tracking-[1em] border-2 border-white/20"
                  >
                    LINK_START
                  </motion.button>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* TITAN OS DOCK (X100) */}
          <div className="absolute bottom-12 left-8 right-8 h-28 glass rounded-[60px] border-foreground/15 dark:border-white/15 flex items-center justify-around px-6 z-60 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.4)]">
            {["home", "search", "chat", "profile"].map((id, i) => {
              const Icon = [HomeIcon, Search, MessageSquare, User][i];
              return (
                <button
                  key={`os-dock-titan-${id}`}
                  onClick={() => setActiveTab(id)}
                  className="relative p-10 group flex flex-col items-center justify-center"
                >
                  <AnimatePresence>
                    {activeTab === id && (
                      <motion.div
                        layoutId="dock-glow-titan"
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        className="absolute inset-0 bg-primary/30 blur-2xl rounded-full -z-10"
                      />
                    )}
                  </AnimatePresence>
                  <Icon
                    size={40}
                    strokeWidth={activeTab === id ? 2.5 : 1.5}
                    className={
                      activeTab === id
                        ? "text-primary shadow-glow-primary scale-150 transition-all duration-700"
                        : "text-foreground/30 dark:text-white/30 group-hover:text-primary transition-all group-hover:scale-110"
                    }
                  />
                  {activeTab === id && (
                    <motion.div
                      layoutId="dock-dot"
                      className="absolute -bottom-2 w-1.5 h-1.5 bg-primary rounded-full shadow-glow-primary"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-48 h-2.5 bg-foreground/20 dark:bg-white/20 rounded-full" />
        </div>
      </motion.div>

      {/* Cinematic Pixel Nebula (STABLE) */}
      {pixelStats.map((p, i) => (
        <motion.div
          key={`pixel-nebula-stable-${i}`}
          animate={{
            y: [0, p.distY, 0],
            x: [0, p.distX, 0],
            opacity: [0.05, 0.3, 0.05],
            scale: [0.3, 1.8, 0.3],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
          }}
          className="absolute w-2 h-2 bg-primary/50 blur-xs rounded-full -z-10 will-change-transform"
          style={{
            top: p.top,
            left: p.left,
          }}
        />
      ))}

      {/* Absolute Peripheral HUD Labels */}
      <div className="absolute bottom-10 left-10 pointer-events-none opacity-20">
        <div className="flex flex-col gap-2">
          <span className="text-[10px] font-black uppercase tracking-[0.5em] text-primary">
            Spatial_Link_A1
          </span>
          <div className="w-16 h-1 bg-primary" />
        </div>
      </div>
    </div>
  );
}
