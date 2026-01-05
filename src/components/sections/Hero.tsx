"use client";

import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
  useSpring,
} from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  Play,
  Box,
  Zap,
  Cpu,
  Orbit,
  Terminal,
  Command,
  Activity,
  Layers,
  MousePointer2,
} from "lucide-react";
import MobileMockup from "@/components/mockup/MobileMockup";
import { useRef, useState, useEffect } from "react";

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
  const containerRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setIsLoaded(true);
    const handleMouse = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const springConfig = { stiffness: 100, damping: 30 };
  const heroY = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, 200]),
    springConfig
  );
  const heroOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);
  const mockupScale = useSpring(
    useTransform(scrollYProgress, [0, 1], [1, 1.4]),
    springConfig
  );
  const mockupRotate = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, 20]),
    springConfig
  );
  const bgTextX = useTransform(scrollYProgress, [0, 1], [0, -800]);

  // Magnetic Mouse Follow for Background Text
  const textX = useSpring(
    (mousePos.x - (typeof window !== "undefined" ? window.innerWidth / 2 : 0)) *
      0.05,
    springConfig
  );
  const textY = useSpring(
    (mousePos.y -
      (typeof window !== "undefined" ? window.innerHeight / 2 : 0)) *
      0.05,
    springConfig
  );

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-[200vh] pt-48 pb-20 px-6 overflow-hidden flex flex-col items-center"
    >
      {/* 1. Cinematic Hyper-Space Layer */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        {/* Morphing Background Blobs */}
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] morphing-blob mix-blend-screen dark:mix-blend-overlay" />
        <div
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] morphing-blob animation-delay-4000 mix-blend-screen dark:mix-blend-overlay"
          style={{ background: "var(--color-accent)" }}
        />

        {/* Massive Kinetic Background Text */}
        <motion.div
          style={{ x: bgTextX, y: textY }}
          className="absolute top-1/3 left-0 text-[500px] font-black opacity-[0.03] dark:opacity-[0.01] text-foreground whitespace-nowrap leading-none select-none italic tracking-tighter"
        >
          LOKITO GEN-ALPHA REVOLUTION 2026
        </motion.div>

        {/* Perspective Grid with Warp Effect */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--grid-color)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-color)_1px,transparent_1px)] bg-size-[120px_120px] mask-[radial-gradient(ellipse_80%_80%_at_50%_0%,#000_60%,transparent_100%)] opacity-30" />
      </div>

      <motion.div
        style={{ y: heroY, opacity: heroOpacity }}
        className="max-w-[1600px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center sticky top-48 z-10"
      >
        {/* TEXT CONTENT - Left Side */}
        <div className="lg:col-span-7 space-y-20 preserve-3d">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: isLoaded ? 1 : 0, x: 0 }}
            className="flex items-center gap-10"
          >
            <div className="px-10 py-4 rounded-3xl glass border-primary/40 text-primary font-black text-xs uppercase tracking-[0.8em] shadow-glow-primary flex items-center gap-5">
              <Orbit size={20} className="animate-spin-slow" />
              {t.hero.tag}
            </div>
            <div className="hidden xl:flex items-center gap-4 text-[11px] font-black opacity-30 uppercase tracking-[0.4em]">
              <Activity size={14} /> System Active
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse ml-2" />
            </div>
          </motion.div>

          <div className="space-y-4">
            <motion.h1 className="text-[100px] md:text-[200px] font-black font-heading leading-[0.65] tracking-tighter italic perspective-3000">
              <motion.span
                initial={{ opacity: 0, y: 100, rotateX: 90 }}
                animate={{ opacity: isLoaded ? 1 : 0, y: 0, rotateX: 0 }}
                transition={{ duration: 1.5, type: "spring", bounce: 0.3 }}
                className="block hover:rotate-y-12 transition-transform origin-left"
              >
                NEURAL
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 100, rotateX: 90 }}
                animate={{ opacity: isLoaded ? 1 : 0, y: 0, rotateX: 0 }}
                transition={{
                  duration: 1.5,
                  delay: 0.2,
                  type: "spring",
                  bounce: 0.3,
                }}
                className="text-glow block hover:-rotate-y-12 transition-transform origin-left"
              >
                ENGINE
              </motion.span>
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: isLoaded ? 1 : 0, x: 0 }}
            transition={{ delay: 0.8 }}
            className="text-4xl text-foreground/80 font-bold leading-[1.1] max-w-2xl border-l-[20px] border-primary pl-16 italic tracking-tight"
          >
            {t.hero.desc}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: isLoaded ? 1 : 0, y: 0 }}
            transition={{ delay: 1.2 }}
            className="flex flex-wrap gap-12"
          >
            <motion.button
              whileHover={{ scale: 1.05, translateY: -5 }}
              onClick={(e) => scrollToSection(e, "#download")}
              className="btn-cinematic h-32 px-24 text-3xl group cursor-none"
            >
              {t.hero.cta}
              <div className="w-14 h-14 rounded-3xl bg-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-primary transition-all ml-8">
                <ArrowRight size={32} />
              </div>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05, translateY: -5 }}
              onClick={(e) => scrollToSection(e, "#features")}
              className="glass h-32 px-14 rounded-[40px] font-black text-3xl hover:bg-foreground hover:text-background transition-all cursor-none flex items-center gap-8 border-[6px] border-primary/20 group overflow-hidden"
            >
              <div className="p-5 bg-primary/20 rounded-3xl group-hover:bg-primary group-hover:text-white transition-all">
                <Play size={32} fill="currentColor" />
              </div>
              Boot up
            </motion.button>
          </motion.div>

          {/* Epic Scientific HUD */}
          <div className="grid grid-cols-3 gap-16 pt-20 border-t-4 border-foreground/5">
            {[
              {
                icon: Activity,
                label: "Core stability",
                val: "99.9%",
                color: "text-blue-500",
              },
              {
                icon: Zap,
                label: "Neural Speed",
                val: "0.01MS",
                color: "text-purple-500",
              },
              {
                icon: Layers,
                label: "Render Engine",
                val: "v10.0",
                color: "text-accent",
              },
            ].map((hud, i) => (
              <div key={i} className="flex flex-col gap-5 group">
                <div className="flex items-center gap-4 opacity-40">
                  <hud.icon size={24} className={hud.color} />
                  <span className="text-xs font-black uppercase tracking-[0.5em]">
                    {hud.label}
                  </span>
                </div>
                <span className="text-4xl font-black font-heading tracking-tighter group-hover:translate-x-4 transition-transform origin-left">
                  {hud.val}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* MOCKUP CONTAINER - Right Side */}
        <div className="lg:col-span-5 relative flex justify-center perspective-3000">
          <motion.div
            style={{ scale: mockupScale, rotate: mockupRotate }}
            className="relative z-10"
          >
            {/* Massive Cinematic Volumetric Pulse */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[160%] h-[160%] bg-primary/30 blur-[250px] -z-10 animate-pulse rounded-full mix-blend-screen" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border-4 border-dashed border-primary/20 animate-spin-slow rounded-full -z-10" />

            <MobileMockup
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              lang={lang}
            />
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Journey HUD */}
      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-8 opacity-40"
      >
        <div className="h-40 w-px bg-linear-to-b from-primary via-primary to-transparent" />
        <div className="flex flex-col items-center gap-2">
          <MousePointer2 className="text-primary animate-bounce" size={32} />
          <span className="text-sm font-black uppercase tracking-[1em] text-primary">
            Initialize Journey
          </span>
        </div>
      </motion.div>
    </section>
  );
}
