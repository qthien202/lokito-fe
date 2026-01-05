"use client";

import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
  useSpring,
  useMotionValue,
} from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  Play,
  Zap,
  Activity,
  Orbit,
  Command,
  Layers,
  MousePointer2,
  BoxSelect,
  Eye,
  Terminal,
  Radiation,
} from "lucide-react";
import MobileMockup from "@/components/mockup/MobileMockup";
import { useRef, useState, useEffect, useMemo } from "react";

interface HeroProps {
  t: any;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  lang: "vi" | "en";
  scrollToSection: (
    e: React.MouseEvent<HTMLButtonElement>,
    href: string
  ) => void;
}

export default function Hero({
  t,
  activeTab,
  setActiveTab,
  lang,
  scrollToSection,
}: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  // Mouse tilt values (MotionValues do NOT trigger re-renders)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    setMounted(true);
    const handleMouse = (e: MouseEvent) => {
      // Calculate normalized mouse position (-1 to 1)
      // directly updating MotionValues for GPU-only updates
      mouseX.set((e.clientX / window.innerWidth) * 2 - 1);
      mouseY.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, [mouseX, mouseY]);

  // FIX: Hydration safe useScroll
  const { scrollYProgress } = useScroll({
    target: mounted ? containerRef : undefined,
    offset: ["start start", "end start"],
  });

  const springConfig = { stiffness: 100, damping: 30, restDelta: 0.001 };
  const heroY = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, 400]),
    springConfig
  );
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const mockupScale = useSpring(
    useTransform(scrollYProgress, [0, 1], [1, 1.6]),
    springConfig
  );
  const mockupRotate = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, 45]),
    springConfig
  );
  const bgTextX = useTransform(scrollYProgress, [0, 1], [0, -1200]);

  // Stage Tilt - Ultra Cinematic
  const tiltX = useSpring(useTransform(mouseY, [-1, 1], [5, -5]), springConfig);
  const tiltY = useSpring(useTransform(mouseX, [-1, 1], [-5, 5]), springConfig);

  // Background Text Follow
  const textXFollow = useSpring(
    useTransform(mouseX, [-1, 1], [-30, 30]),
    springConfig
  );
  const textYFollow = useSpring(
    useTransform(mouseY, [-1, 1], [-30, 30]),
    springConfig
  );

  // STABLE NEBULA DATA for background
  const nebulaParticles = useMemo(
    () =>
      Array.from({ length: 3 }).map((_, i) => ({
        top: `${i * 30}%`,
        left: `${(i % 2) * 40}%`,
        duration: 20 + i * 10,
        color: i === 0 ? "var(--color-primary)" : "var(--color-accent)",
      })),
    []
  );

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-[250vh] pt-60 pb-40 px-8 overflow-hidden flex flex-col items-center perspective-3000"
    >
      {/* 1. LAYER ONE: ARCHITECTURAL DEPTH */}
      <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden select-none">
        {/* Cinematic Spotlight (GPU Optimized) */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_0%,var(--color-primary),transparent_70%)] opacity-20 transform-gpu backface-hidden" />

        {/* Light Leak Overlay */}
        <div className="absolute inset-0 focus-light opacity-40 transform-gpu backface-hidden" />

        {/* Vertical Architectural Text (Stabilized) */}
        <motion.div
          style={{ y: useTransform(scrollYProgress, [0, 1], [0, -500]) }}
          className="absolute left-10 top-20 h-full w-20 flex flex-col items-center gap-20 opacity-10 will-change-transform transform-gpu"
        >
          <span className="text-[12px] font-black uppercase tracking-[2em] rotate-180 [writing-mode:vertical-lr] text-primary whitespace-nowrap">
            CORE_NEURAL_REVOLUTION_2026
          </span>
          <div className="flex-1 w-px bg-linear-to-b from-primary via-primary/50 to-transparent" />
        </motion.div>

        <motion.div
          style={{ y: useTransform(scrollYProgress, [0, 1], [0, 500]) }}
          className="absolute right-10 top-20 h-full w-20 flex flex-col items-center gap-20 opacity-10 will-change-transform transform-gpu"
        >
          <div className="flex-1 w-px bg-linear-to-b from-transparent via-primary/50 to-primary" />
          <span className="text-[12px] font-black uppercase tracking-[2em] [writing-mode:vertical-lr] text-primary whitespace-nowrap">
            SYSTEM_BOOT_SEQUENCE_V4
          </span>
        </motion.div>

        {/* Warp-Speed Grid - Simplified Masking for performance */}
        <div className="absolute inset-0 overflow-hidden transform-gpu">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--grid-color)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-color)_1px,transparent_1px)] bg-size-[180px_180px] opacity-30" />
          {/* Radial mask overlay (More performant than CSS mask) */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_100%_100%_at_50%_40%,transparent_30%,var(--background)_100%)] opacity-80" />
        </div>

        {/* Ambient Nebula Particles (Memoized and GPU forced) */}
        <div className="absolute inset-0 transform-gpu">
          {nebulaParticles.map((p, i) => (
            <motion.div
              key={`nebula-hero-stable-${i}`}
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.1, 0.2, 0.1],
                rotate: [0, 45, 0],
              }}
              transition={{
                duration: p.duration,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute w-[800px] h-[800px] blur-[220px] rounded-full pointer-events-none will-change-[transform,opacity]"
              style={{
                background: p.color,
                top: p.top,
                left: p.left,
                mixBlendMode: "screen",
              }}
            />
          ))}
        </div>
      </div>

      {/* 2. LAYER TWO: KINETIC 3D STAGE */}
      <motion.div
        style={{
          rotateX: tiltX,
          rotateY: tiltY,
          transformStyle: "preserve-3d",
        }}
        className="max-w-[1800px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-20 items-center sticky top-48 z-10 will-change-transform"
      >
        <div className="lg:col-span-12 grid grid-cols-1 lg:grid-cols-12 gap-20 items-center w-full">
          {/* TEXT CONTENT COLUMN */}
          <motion.div
            style={{ opacity: heroOpacity }}
            className="lg:col-span-7 space-y-16 preserve-3d will-change-[opacity,transform]"
          >
            <motion.div
              initial={{ opacity: 0, x: -150 }}
              animate={{ opacity: mounted ? 1 : 0, x: 0 }}
              className="flex items-center gap-12"
            >
              <div className="px-10 py-4 rounded-[28px] glass border-primary/40 text-primary font-black text-xs uppercase tracking-[0.8em] shadow-glow-primary flex items-center gap-6 group overflow-hidden relative">
                <Orbit
                  size={20}
                  className="animate-spin-slow group-hover:scale-150 transition-transform"
                />
                <span className="relative z-10">
                  THE_NEURAL_CHRONICLES_v2.0
                </span>
              </div>
            </motion.div>

            {/* MASSIVE TITLES */}
            <motion.h1
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-[120px] md:text-[200px] font-black font-heading leading-[0.85] -tracking-widest italic relative z-10"
            >
              <span className="block hover:text-glow-primary transition-all duration-700">
                NEURAL
              </span>
              <span className="text-glow-primary block translate-x-20 hover:scale-105 transition-all duration-700 origin-left">
                ENGINE
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: mounted ? 1 : 0, y: 0 }}
              transition={{ delay: 1, type: "spring" }}
              className="relative"
            >
              <div className="absolute left-0 top-0 w-2 h-full bg-linear-to-b from-primary via-primary/50 to-transparent rounded-full shadow-glow-primary" />
              <p className="text-4xl md:text-5xl text-foreground font-black leading-none max-w-4xl pl-20 italic -tracking-tighter uppercase opacity-80">
                {t.hero.desc}
              </p>
            </motion.div>

            {/* EPIC BUTTONS (Refined Glass-on-Glass) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: mounted ? 1 : 0, scale: 1 }}
              transition={{ delay: 1.4, type: "spring" }}
              className="flex flex-wrap gap-14"
            >
              <motion.button
                whileHover={{
                  scale: 1.05,
                  translateY: -10,
                  boxShadow: "0 40px 100px -20px rgba(59, 130, 246, 0.4)",
                }}
                whileTap={{ scale: 0.95 }}
                onClick={(e) => scrollToSection(e, "#download")}
                className="btn-cinematic h-36 px-24 text-3xl group cursor-none border-2 border-primary/40 relative overflow-hidden transform-gpu backface-hidden"
              >
                <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-10 transition-opacity" />
                <Zap size={32} className="group-hover:text-glow-primary" />
                {t.hero.cta}
                <ArrowRight
                  size={32}
                  className="ml-8 group-hover:translate-x-4 transition-transform"
                />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05, translateY: -10 }}
                whileTap={{ scale: 0.95 }}
                onClick={(e) => scrollToSection(e, "#features")}
                className="glass h-36 px-20 rounded-full font-black text-3xl border-primary/20 hover:border-primary transition-all flex items-center gap-8 group transform-gpu backface-hidden"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary transition-all">
                  <Play size={24} fill="currentColor" />
                </div>
                <span className="tracking-[0.4em]">INIT_OS</span>
              </motion.button>
            </motion.div>

            {/* Xịn x100 HUD Grid */}
            <div className="grid grid-cols-3 gap-20 pt-32 border-t-8 border-foreground/5 relative overflow-hidden">
              <div className="absolute inset-0 bg-linear-to-r from-primary/5 via-transparent to-transparent -translate-x-full animate-shimmer" />
              {[
                {
                  icon: Activity,
                  label: "Neural stability",
                  val: "99.9%",
                  color: "text-blue-500",
                  sub: "CORE_01_OPTIMIZED",
                },
                {
                  icon: Command,
                  label: "Logic speed",
                  val: "0.001MS",
                  color: "text-purple-500",
                  sub: "KERNEL_REALTIME",
                },
                {
                  icon: Layers,
                  label: "Spatial Depth",
                  val: "v2026",
                  color: "text-accent",
                  sub: "Z_AXIS_LOCKED",
                },
              ].map((hud, i) => (
                <div
                  key={i}
                  className="flex flex-col gap-6 group cursor-default"
                >
                  <div className="flex items-center gap-6 opacity-30 group-hover:opacity-100 transition-opacity">
                    <div
                      className={`p-3 rounded-xl bg-foreground/5 ${hud.color}`}
                    >
                      <hud.icon size={28} />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-black uppercase tracking-[0.4em]">
                        {hud.label}
                      </span>
                      <span className="text-[10px] font-bold opacity-50">
                        {hud.sub}
                      </span>
                    </div>
                  </div>
                  <span className="text-6xl font-black font-heading tracking-[-0.05em] group-hover:text-primary transition-colors group-hover:translate-x-4 duration-500 origin-left italic">
                    {hud.val}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
          {/* MOCKUP CONTAINER - Right Side High Impact */}
          <div className="lg:col-span-1" /> {/* Spacer */}
          <div className="lg:col-span-4 relative flex justify-center">
            <motion.div
              style={{
                scale: mockupScale,
                rotate: mockupRotate,
                z: 200,
                opacity: heroOpacity,
              }}
              className="relative z-10 will-change-[opacity,transform,scale] backface-hidden"
            >
              {/* Massive Volumetric Pulse (Enhanced) */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200%] h-[200%] bg-primary/20 blur-[300px] -z-10 animate-pulse rounded-full mix-blend-plus-lighter" />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] border-20 border-dashed border-primary/10 rounded-full -z-10"
              />

              <MobileMockup
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                lang={lang}
                mouseX={mouseX}
                mouseY={mouseY}
              />

              {/* Cinematic stage floor reflection */}
              <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-[120%] h-40 bg-linear-to-t from-primary/10 to-transparent blur-3xl opacity-50 -rotate-x-90" />
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* 3. LAYER THREE: SCROLL HUD OVERLAY */}
      <motion.div
        animate={{ y: [0, 30, 0], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 left-1/2 -translate-x-1/2 flex flex-col items-center gap-10"
      >
        <div className="h-60 w-px bg-linear-to-b from-primary via-primary to-transparent" />
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-full border-2 border-primary/40 flex items-center justify-center animate-bounce">
            <MousePointer2 className="text-primary" size={32} />
          </div>
          <div className="flex flex-col items-center">
            <span className="text-sm font-black uppercase tracking-[1.5em] text-primary ml-[1.5em] text-glow">
              Initiate_Descent
            </span>
            <span className="text-[10px] font-black opacity-20 uppercase tracking-[0.5em] mt-2">
              Neural_Link_Stable
            </span>
          </div>
        </div>
      </motion.div>

      {/* Corner Data Tags */}
      <div className="absolute top-20 right-20 flex flex-col items-end opacity-10 gap-2">
        <span className="text-[10px] font-black uppercase tracking-widest">
          LOKITO_TECH_SPEC_v2026.4
        </span>
        <div className="flex gap-1">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="w-8 h-1 bg-primary" />
          ))}
        </div>
      </div>
    </section>
  );
}
