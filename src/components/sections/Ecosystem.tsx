"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import {
  Zap,
  Monitor,
  Smartphone,
  Terminal,
  Cpu,
  Network,
  Share2,
  ShieldCheck,
  Database,
  Radio,
} from "lucide-react";
import { useRef } from "react";

interface EcosystemProps {
  t: any;
}

export default function Ecosystem({ t }: EcosystemProps) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const springConfig = { stiffness: 100, damping: 30 };
  const rotateX = useSpring(
    useTransform(scrollYProgress, [0, 1], [15, -15]),
    springConfig
  );
  const scale = useSpring(
    useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]),
    springConfig
  );

  return (
    <section
      ref={containerRef}
      id="ecosystem"
      className="py-80 px-6 relative overflow-hidden perspective-3000"
    >
      {/* 1. Cinematic Background layers */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute inset-0 bg-linear-to-b from-transparent via-primary/10 to-transparent opacity-30" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,var(--grid-color)_1px,transparent_1px)] bg-size-[60px_60px] opacity-20" />

        {/* Floating Neural Nodes in Background */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={`ecosystem-node-${i}`}
            animate={{
              y: [0, -40, 0],
              opacity: [0.1, 0.3, 0.1],
              rotate: [0, 360],
            }}
            transition={{ duration: 10 + i * 5, repeat: Infinity }}
            className="absolute text-primary opacity-10"
            style={{
              top: `${20 * i}%`,
              left: `${Math.random() * 80}%`,
              scale: 1 + i * 0.5,
            }}
          >
            <Network size={100} />
          </motion.div>
        ))}
      </div>

      <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-40 items-center">
        {/* TEXT CONTENT */}
        <div className="space-y-24 preserve-3d">
          <div className="space-y-12">
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="flex items-center gap-6"
            >
              <div className="w-16 h-1.5 bg-primary rounded-full" />
              <span className="text-primary font-black uppercase tracking-[1em] text-xs">
                Neural Network Architecture
              </span>
            </motion.div>

            <h2 className="text-[80px] md:text-[140px] font-black font-heading tracking-tighter leading-[0.7] italic text-foreground">
              {t.ecosystem.title.split(" ").map((w: string, i: number) => (
                <span
                  key={`eco-title-${i}`}
                  className={i === 1 ? "text-glow block" : "block"}
                >
                  {w}
                </span>
              ))}
            </h2>

            <p className="text-3xl font-bold text-text-muted max-w-xl border-l-[16px] border-primary pl-16 italic opacity-80">
              {t.ecosystem.subtitle}
            </p>
          </div>

          {/* Core Modules Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
            {[
              {
                icon: Smartphone,
                title: "MOBILE CORE",
                val: "STABLE",
                desc: "Xử lý đa luồng native",
              },
              {
                icon: Database,
                title: "DATA NODE",
                val: "ENCRYPTED",
                desc: "Bảo mật phi tập trung",
              },
              {
                icon: Share2,
                title: "SYNC EDGE",
                val: "REALTIME",
                desc: "Đồng bộ hóa tức thì",
              },
              {
                icon: Radio,
                title: "NEURAL LINK",
                val: "ACTIVE",
                desc: "Giao tiếp sóng não giả lập",
              },
            ].map((item, i) => (
              <motion.div
                key={`module-${i}`}
                whileHover={{
                  scale: 1.05,
                  x: 15,
                  translateZ: 50,
                  boxShadow: "0 40px 80px -20px rgba(59, 130, 246, 0.3)",
                }}
                className="glass-card p-12 space-y-6 group cursor-pointer border-foreground/5 dark:border-white/5 bg-linear-to-br from-foreground/5 to-transparent flex flex-col"
              >
                <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-700">
                  <item.icon size={40} />
                </div>
                <div className="space-y-2">
                  <h4 className="text-3xl font-black italic text-foreground">
                    {item.title}
                  </h4>
                  <p className="text-text-muted text-sm font-bold opacity-60">
                    {item.desc}
                  </p>
                </div>
                <div className="flex justify-between items-center pt-6 opacity-40">
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">
                    {item.val}
                  </span>
                  <div className="w-16 h-px bg-primary" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* INTERACTIVE 3D NEURAL STAGE */}
        <div className="relative aspect-square flex items-center justify-center">
          <motion.div
            style={{ rotateX, scale }}
            className="w-full h-full relative flex items-center justify-center preserve-3d"
          >
            {/* Spinning Orbital Rings */}
            {[1, 2, 3].map((i) => (
              <motion.div
                key={`orbital-${i}`}
                animate={{ rotate: 360 }}
                transition={{
                  duration: 15 + i * 5,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute border border-dashed border-primary/20 rounded-full"
                style={{
                  width: `${60 + i * 15}%`,
                  height: `${60 + i * 15}%`,
                  rotateX: 45 * i,
                  rotateY: 20 * i,
                }}
              />
            ))}

            {/* Central 3D Core Container */}
            <motion.div
              animate={{ rotateY: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="w-[80%] h-[80%] relative preserve-3d"
            >
              {/* Translucent Glass Planes */}
              <div className="absolute inset-0 glass rounded-[80px] border-white/20 translate-z-[-150px] opacity-10" />
              <div className="absolute inset-0 glass rounded-[80px] border-white/20 translate-z-[150px] opacity-10" />

              {/* Main Core Cube */}
              <div className="absolute inset-0 flex items-center justify-center glass rounded-[60px] border-primary/40 bg-linear-to-br from-primary/30 to-accent/30 shadow-[0_0_150px_rgba(59,130,246,0.4)] overflow-hidden">
                <div className="relative">
                  <motion.div
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.5, 1, 0.5],
                    }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="absolute inset-0 bg-white blur-3xl opacity-20"
                  />
                  <Zap
                    size={200}
                    className="text-white fill-white/20 relative z-10 shadow-glow-primary"
                  />
                </div>

                {/* High-speed Data Stream */}
                <motion.div
                  animate={{ y: ["-100%", "200%"] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-x-0 h-40 bg-linear-to-b from-transparent via-white/40 to-transparent skew-y-12"
                />
              </div>
            </motion.div>
          </motion.div>

          {/* Peripheral HUD Overlays */}
          <div className="absolute -left-20 top-1/2 -translate-y-1/2 flex flex-col items-center gap-10 opacity-30">
            <div className="w-px h-32 bg-linear-to-b from-transparent via-primary to-transparent" />
            <span className="text-xs font-black uppercase tracking-[1em] rotate-180 [writing-mode:vertical-lr] text-primary">
              Neural_Core_Active
            </span>
          </div>

          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -top-10 right-0 w-32 h-32 border-2 border-dashed border-accent/20 rounded-full flex items-center justify-center"
          >
            <div className="w-2 h-2 bg-accent rounded-full animate-ping" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
