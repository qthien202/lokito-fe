"use client";

import { motion } from "framer-motion";
import {
  Activity,
  Shield,
  Smile,
  Terminal,
  Cpu,
  Zap,
  Globe,
  Gauge,
} from "lucide-react";

interface TechStatsProps {
  t: any;
}

export default function TechStats({ t }: TechStatsProps) {
  return (
    <section
      id="tech"
      className="py-96 px-8 max-w-[1800px] mx-auto text-center space-y-60 relative overflow-hidden"
    >
      {/* 1. LAYER ONE: THE NEURAL GRID (X100) */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[800px] bg-primary/5 blur-[200px] rounded-full" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--grid-color)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-color)_1px,transparent_1px)] bg-size-[120px_120px] opacity-20" />
      </div>

      {/* 2. CINEMATIC HEADER (X100) */}
      <div className="space-y-16 relative">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="px-10 py-4 glass border-primary/40 text-primary font-black uppercase tracking-[1.2em] text-xs inline-block"
        >
          NEURAL_TERMINAL_V.2.0
        </motion.div>

        <h2 className="text-[100px] md:text-[200px] font-black font-heading tracking-[-0.08em] leading-[0.6] italic uppercase text-foreground">
          {t.tech.title.split(" ").map((w: string, i: number) => (
            <motion.span
              key={`tech-title-x-${i}`}
              initial={{ opacity: 0, rotateX: 90 }}
              whileInView={{ opacity: 1, rotateX: 0 }}
              transition={{ delay: i * 0.1, duration: 1 }}
              className={i === 1 ? "text-glow block" : "block"}
            >
              {w}
            </motion.span>
          ))}
        </h2>

        <p className="text-4xl md:text-5xl font-black text-text-muted max-w-4xl mx-auto italic border-l-32 border-primary pl-20 text-left uppercase tracking-tighter shadow-glow-primary">
          {t.tech.subtitle}
        </p>
      </div>

      {/* 3. TITANIUM ANALYTICS GRID (X100) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-20 relative perspective-3000">
        {t.tech.stats.map((stat: any, i: number) => (
          <motion.div
            key={`tech-stat-x-${i}`}
            initial={{ opacity: 0, y: 150, rotateX: 45 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true }}
            whileHover={{
              scale: 1.15,
              rotateX: i === 0 ? 15 : i === 2 ? -15 : 5,
              rotateY: 15,
              translateY: -30,
              translateZ: 150,
              boxShadow: "0 100px 200px -40px rgba(59, 130, 246, 0.4)",
            }}
            className="glass-card p-24 space-y-12 flex flex-col items-center border-foreground/10 dark:border-white/10 bg-linear-to-br from-foreground/[0.05] to-transparent cursor-none preserve-3d group shadow-3xl"
          >
            {/* HUD Corner Triggers */}
            <div className="absolute top-0 right-0 w-32 h-32 border-t-4 border-r-4 border-primary opacity-0 group-hover:opacity-100 transition-all duration-700 rounded-tr-[48px]" />

            <div className="w-32 h-32 bg-primary/10 rounded-[40px] flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-1000 group-hover:rotate-y-180 shadow-2xl border-2 border-primary/20">
              <stat.icon size={60} strokeWidth={1} />
            </div>

            <div className="space-y-4 preserve-3d">
              <h4 className="text-8xl md:text-9xl font-black font-heading text-glow tracking-tighter italic leading-none translate-z-[80px]">
                {stat.value}
              </h4>
              <div className="flex flex-col gap-2 translate-z-[40px]">
                <span className="text-[10px] font-black uppercase tracking-[0.8em] opacity-40 group-hover:opacity-100 transition-opacity">
                  {stat.label}
                </span>
                <div className="w-24 h-px bg-primary/20 mx-auto" />
              </div>
            </div>

            {/* Kinetic Data Stream Overlay */}
            <div className="absolute bottom-0 left-0 w-full h-2 overflow-hidden opacity-20">
              <motion.div
                animate={{ x: ["-100%", "100%"] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="w-full h-full bg-linear-to-r from-transparent via-primary to-transparent"
              />
            </div>
          </motion.div>
        ))}
      </div>

      {/* 4. FOOTER ENGINE STATUS (X100) */}
      <div className="pt-40 opacity-40 flex flex-col items-center gap-10">
        <div className="flex items-center gap-12">
          <div className="w-32 h-px bg-linear-to-r from-transparent via-primary to-transparent" />
          <Gauge className="text-primary animate-spin-slow" size={48} />
          <div className="w-32 h-px bg-linear-to-l from-transparent via-primary to-transparent" />
        </div>
        <div className="flex flex-col items-center gap-2">
          <span className="text-sm font-black uppercase tracking-[1.5em] text-foreground text-glow ml-[1.5em]">
            LOKITO_ENGINE_v.2026.4
          </span>
          <span className="text-[10px] font-black uppercase tracking-[0.5em] opacity-50">
            Identity_Protocol_Verified
          </span>
        </div>
      </div>

      {/* Peripheral HUD Labels */}
      <div className="absolute top-1/2 left-20 -translate-y-1/2 opacity-10 hidden xl:flex flex-col gap-20">
        <span className="text-xs font-black uppercase tracking-[1em] rotate-180 [writing-mode:vertical-lr]">
          Analytics_Channel_01
        </span>
        <span className="text-xs font-black uppercase tracking-[1em] rotate-180 [writing-mode:vertical-lr]">
          Security_Level_9
        </span>
      </div>
    </section>
  );
}
