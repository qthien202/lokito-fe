"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import {
  Sparkles,
  Zap,
  Shield,
  Camera,
  Cpu,
  Globe,
  Activity,
  Binary,
  Terminal,
} from "lucide-react";

interface FeaturesProps {
  t: any;
}

export default function Features({ t }: FeaturesProps) {
  const containerRef = useRef<HTMLElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // FIX: Hydration safe useScroll
  const { scrollYProgress } = useScroll({
    target: mounted ? containerRef : undefined,
    offset: ["start end", "end start"],
  });

  const springConfig = { stiffness: 100, damping: 30 };
  const rotateX = useSpring(
    useTransform(scrollYProgress, [0, 1], [30, -30]),
    springConfig
  );
  const scale = useSpring(
    useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]),
    springConfig
  );

  return (
    <section
      ref={containerRef}
      id="features"
      className="py-96 px-8 max-w-[1800px] mx-auto space-y-60 perspective-3000"
    >
      {/* 1. Cinematic Header (X100) */}
      <div className="space-y-16 max-w-7xl relative">
        <motion.div
          initial={{ opacity: 0, x: -150 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="flex items-center gap-10"
        >
          <div className="w-24 h-2 bg-primary rounded-full shadow-glow-primary" />
          <span className="text-primary font-black uppercase tracking-[1em] text-sm text-glow">
            System_Capabilities_v4.0
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, scale: 0.7, rotateX: 60 }}
          whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, type: "spring" }}
          className="text-[100px] md:text-[200px] font-black font-heading tracking-[-0.08em] leading-[0.6] italic text-foreground uppercase"
        >
          VÂN HÀNH <br /> <span className="text-glow">TUYỆT ĐỐI</span>
        </motion.h2>

        <p className="text-foreground text-5xl max-w-5xl font-black leading-none italic border-l-40 border-primary pl-20 opacity-90 uppercase tracking-tighter">
          Khai phá toàn bộ tiềm năng của mạng xã hội thế hệ mới với các module
          xử lý được tối ưu hóa đến từng nano giây.
        </p>

        {/* Background Peripheral HUD */}
        <div className="absolute top-0 right-0 hidden lg:flex flex-col items-end opacity-20 gap-4">
          <Binary size={100} className="text-primary" />
          <span className="text-[10px] font-black uppercase tracking-[0.5em] [writing-mode:vertical-lr]">
            Stream_Buffer_Active
          </span>
        </div>
      </div>

      {/* 2. Grid Features (X100 Titanium Cards) */}
      <motion.div
        style={{ rotateX, scale }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 preserve-3d"
      >
        {t.features.map((f: any, i: number) => (
          <motion.div
            key={f.id}
            initial={{ opacity: 0, y: 200, rotateY: 30 }}
            whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, delay: i * 0.2, type: "spring" }}
            whileHover={{
              scale: 1.1,
              translateZ: 150,
              rotateY: i % 2 === 0 ? 10 : -10,
              boxShadow: "0 80px 160px -40px rgba(59, 130, 246, 0.6)",
            }}
            className="glass-card p-24 space-y-16 relative overflow-hidden group border-foreground/10 dark:border-white/10 bg-linear-to-br from-foreground/[0.05] to-transparent cursor-none preserve-3d"
          >
            {/* Dynamic HUD Geometry overlays */}
            <div className="absolute top-0 right-0 w-48 h-48 border-t-8 border-r-8 border-primary opacity-0 group-hover:opacity-100 transition-all duration-1000 rounded-tr-[80px] translate-x-32 -translate-y-32 group-hover:translate-x-0 group-hover:translate-y-0" />
            <div className="absolute bottom-0 left-0 w-32 h-32 border-b-4 border-l-4 border-accent opacity-0 group-hover:opacity-100 transition-all duration-1000 rounded-bl-[48px] -translate-x-20 translate-y-20 group-hover:translate-x-0 group-hover:translate-y-0" />

            <div className="absolute -top-60 -right-60 w-[400px] h-[400px] bg-primary/20 blur-[150px] rounded-full group-hover:bg-primary/40 transition-all duration-1000 group-hover:scale-150" />

            <div className="w-36 h-36 rounded-[48px] bg-primary/10 flex items-center justify-center text-primary shadow-[0_0_60px_rgba(59,130,246,0.2)] transition-all duration-1000 group-hover:rotate-y-180 group-hover:scale-125 border-2 border-primary/20 relative">
              <f.icon size={80} strokeWidth={1} />
              {/* Spinning Ring behind icon */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="absolute inset-[-20px] border-2 border-dashed border-primary/10 rounded-full group-hover:opacity-100 opacity-30"
              />
            </div>

            <div className="space-y-10">
              <h3 className="text-6xl font-black font-heading tracking-[-0.05em] group-hover:text-primary transition-colors text-foreground italic uppercase leading-none">
                {f.title}
              </h3>
              <p className="text-text-muted text-3xl leading-snug font-bold italic opacity-60 group-hover:opacity-100 transition-opacity uppercase tracking-tighter">
                {f.desc}
              </p>
            </div>

            {/* Sci-fi Advanced Data Monitor HUD */}
            <div className="pt-16 flex justify-between items-end opacity-0 group-hover:opacity-100 transition-all duration-1000 transform translate-y-10 group-hover:translate-y-0">
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-[10px] font-black uppercase tracking-[0.5em] text-primary">
                    Core_Status
                  </span>
                </div>
                <span className="text-xs font-black italic">
                  PROTOCOL_EX_0{i + 1}: STABLE
                </span>
              </div>
              <div className="flex flex-col items-end gap-2">
                <Terminal size={20} className="text-primary opacity-40" />
                <div className="w-32 h-1 bg-linear-to-r from-primary to-transparent" />
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
