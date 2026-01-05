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
  Boxes,
  Fingerprint,
  Activity,
} from "lucide-react";
import { useRef, useState, useEffect } from "react";

interface EcosystemProps {
  t: any;
}

export default function Ecosystem({ t }: EcosystemProps) {
  const containerRef = useRef<HTMLElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const { scrollYProgress } = useScroll({
    target: mounted ? containerRef : undefined,
    offset: ["start end", "end start"],
  });

  const springConfig = { stiffness: 100, damping: 30 };
  const rotateX = useSpring(
    useTransform(scrollYProgress, [0, 1], [25, -25]),
    springConfig
  );
  const scale = useSpring(
    useTransform(scrollYProgress, [0, 0.5, 1], [0.75, 1, 0.75]),
    springConfig
  );
  const z = useTransform(scrollYProgress, [0, 0.5, 1], [-400, 0, -400]);

  return (
    <section
      ref={containerRef}
      id="ecosystem"
      className="py-96 px-8 relative overflow-hidden perspective-3000 bg-linear-to-b from-transparent via-primary/2 to-transparent"
    >
      {/* 1. Cinematic Background layers (X100) */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="light-leak opacity-20" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,var(--grid-color)_1px,transparent_1px)] bg-size-[80px_80px] opacity-30" />

        {/* Kinetic Floating Neural Nodes */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={`ecosystem-node-x-${i}`}
            animate={{
              y: [0, -60, 0],
              x: [0, 30, 0],
              opacity: [0.05, 0.15, 0.05],
              rotate: [0, 360],
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 15 + i * 5, repeat: Infinity }}
            className="absolute text-primary"
            style={{
              top: `${15 * i}%`,
              left: `${(i * 18) % 90}%`,
            }}
          >
            <Boxes size={150 + i * 20} strokeWidth={0.5} />
          </motion.div>
        ))}
      </div>

      <div className="max-w-[1700px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-32 items-center">
        {/* TEXT CONTENT - Left (Aggressive Typography) */}
        <div className="lg:col-span-6 space-y-32 preserve-3d">
          <div className="space-y-16">
            <motion.div
              initial={{ opacity: 0, x: -150 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="flex items-center gap-8"
            >
              <div className="w-24 h-2 bg-primary rounded-full shadow-glow-primary" />
              <span className="text-primary font-black uppercase tracking-[1.2em] text-sm">
                Neural_Architecture_v2
              </span>
            </motion.div>

            <h2 className="text-[100px] md:text-[180px] font-black font-heading tracking-[-0.08em] leading-[0.6] italic text-foreground uppercase">
              {t.ecosystem.title.split(" ").map((w: string, i: number) => (
                <motion.span
                  key={`eco-title-x-${i}`}
                  initial={{ opacity: 0, rotateX: 90 }}
                  whileInView={{ opacity: 1, rotateX: 0 }}
                  transition={{ delay: i * 0.1, duration: 1 }}
                  className={i === 1 ? "text-glow block" : "block"}
                >
                  {w}
                </motion.span>
              ))}
            </h2>

            <p className="text-4xl font-black text-foreground max-w-2xl border-l-32 border-primary pl-16 italic opacity-90 uppercase tracking-tighter leading-none">
              {t.ecosystem.subtitle}
            </p>
          </div>

          {/* Module Grid (X100) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
            {[
              {
                icon: Smartphone,
                title: "MOBILE_CORE",
                val: "STABLE",
                desc: "Native multi-threaded engine",
              },
              {
                icon: Database,
                title: "NEURAL_DAT",
                val: "ENCRYPTED",
                desc: "Decentralized node security",
              },
              {
                icon: Share2,
                title: "SYNC_LINK",
                val: "REALTIME",
                desc: "Instantaneous state propagation",
              },
              {
                icon: Activity,
                title: "HEARTBEAT",
                val: "ACTIVE",
                desc: "Real-time system health monitor",
              },
            ].map((item, i) => (
              <motion.div
                key={`module-x-${i}`}
                whileHover={{
                  scale: 1.1,
                  x: 20,
                  translateZ: 100,
                  rotateY: 10,
                  boxShadow: "0 60px 150px -30px rgba(59, 130, 246, 0.4)",
                }}
                className="glass-card p-14 space-y-8 group cursor-none border-foreground/10 dark:border-white/10 bg-linear-to-br from-foreground/5 to-transparent flex flex-col preserve-3d"
              >
                <div className="w-24 h-24 rounded-[32px] bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-1000 group-hover:rotate-y-180 shadow-2xl">
                  <item.icon size={48} />
                </div>
                <div className="space-y-4">
                  <h4 className="text-4xl font-black italic text-foreground tracking-tight">
                    {item.title}
                  </h4>
                  <p className="text-text-muted text-lg font-bold opacity-60 leading-snug">
                    {item.desc}
                  </p>
                </div>
                <div className="flex justify-between items-center pt-8 opacity-30 group-hover:opacity-100 transition-opacity">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black uppercase tracking-[0.5em] text-primary">
                      Module_Status
                    </span>
                    <span className="text-xs font-black">{item.val}</span>
                  </div>
                  <div className="w-20 h-px bg-linear-to-r from-primary to-transparent" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* INTERACTIVE 3D NEURAL STAGE (X100) */}
        <div className="lg:col-span-6 relative aspect-square flex items-center justify-center">
          <motion.div
            style={{ rotateX, scale, translateZ: z }}
            className="w-full h-full relative flex items-center justify-center preserve-3d"
          >
            {/* Massive Spinning Orbital Cluster */}
            {[1, 2, 3, 4, 5].map((i) => (
              <motion.div
                key={`orbital-x-${i}`}
                animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
                transition={{
                  duration: 10 + i * 10,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute border-2 border-dashed border-primary/10 rounded-[100px]"
                style={{
                  width: `${50 + i * 12}%`,
                  height: `${50 + i * 12}%`,
                  rotateX: 30 * i,
                  rotateY: 15 * i,
                  opacity: 0.1 + i * 0.05,
                }}
              />
            ))}

            {/* Central Reality Engine Core */}
            <motion.div
              animate={{ rotateY: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="w-[85%] h-[85%] relative preserve-3d"
            >
              {/* Translucent Kinetic Planes */}
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={`plane-${i}`}
                  animate={{
                    translateZ: [i * 100 - 100, i * 100 - 80, i * 100 - 100],
                    opacity: [0.05, 0.15, 0.05],
                  }}
                  transition={{
                    duration: 5 + i,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute inset-0 glass rounded-[100px] border-white/20"
                  style={{ translateZ: i * 100 - 100 }}
                />
              ))}

              {/* The Reactor Core */}
              <div className="absolute inset-0 flex flex-col items-center justify-center glass rounded-[80px] border-primary/40 bg-linear-to-br from-primary/40 via-accent/30 to-primary/40 shadow-[0_0_200px_rgba(59,130,246,0.5)] overflow-hidden scale-110">
                <div className="relative">
                  <motion.div
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.3, 0.8, 0.3],
                    }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="absolute inset-x-[-100px] inset-y-[-100px] bg-white blur-[150px] opacity-20"
                  />
                  <Zap
                    size={250}
                    className="text-white fill-white/20 relative z-10 shadow-glow-primary animate-pulse"
                  />
                </div>

                {/* Multi-speed Data Streams */}
                <motion.div
                  animate={{ y: ["-100%", "200%"] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute inset-x-0 h-40 bg-linear-to-b from-transparent via-white/40 to-transparent skew-y-12"
                />
                <motion.div
                  animate={{ y: ["-100%", "200%"] }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: "linear",
                    delay: 1,
                  }}
                  className="absolute inset-x-0 h-60 bg-linear-to-t from-transparent via-accent/40 to-transparent -skew-y-12 opacity-50"
                />

                <div className="absolute bottom-12 text-center">
                  <span className="text-xs font-black uppercase tracking-[1em] text-white opacity-40">
                    Core_Reactor_Online
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Holographic Peripheral HUD */}
          <div className="absolute -left-20 top-1/2 -translate-y-1/2 flex flex-col items-center gap-12 opacity-40">
            <div className="w-1.5 h-64 bg-linear-to-b from-transparent via-primary to-transparent rounded-full shadow-glow-primary" />
            <span className="text-xs font-black uppercase tracking-[1.5em] rotate-180 [writing-mode:vertical-lr] text-primary">
              NEURAL_STAGE_v10.4.STABLE
            </span>
          </div>

          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute -top-20 right-0 w-48 h-48 border-4 border-dashed border-accent/20 rounded-full flex items-center justify-center overflow-hidden"
          >
            <div className="w-4 h-4 bg-accent rounded-full animate-ping" />
            <div className="absolute inset-0 bg-accent/5 animate-pulse" />
          </motion.div>

          <div className="absolute bottom-[-40px] right-20 flex items-center gap-6 opacity-20">
            <Fingerprint size={60} />
            <div className="flex flex-col">
              <span className="text-[10px] font-black uppercase tracking-widest">
                Auth_Token
              </span>
              <span className="text-xs font-black">IDENTITY_VERIFIED</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
