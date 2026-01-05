"use client";

import { motion } from "framer-motion";
import {
  Download,
  Rocket,
  ChevronRight,
  Zap,
  Orbit,
  Command,
  Smartphone,
  Cpu,
  Radio,
  Radiation,
} from "lucide-react";

export default function FinalCTA() {
  return (
    <section
      id="download"
      className="py-96 px-8 relative overflow-hidden bg-linear-to-b from-transparent to-primary/5"
    >
      {/* 1. LAYER ONE: COSMIC SINGULARITY (X100) */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,var(--color-primary),transparent_70%)] opacity-20 animate-pulse-slow" />
        <div className="light-leak opacity-40" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,var(--grid-color)_1px,transparent_1px)] bg-size-[100px_100px] opacity-20" />
      </div>

      {/* 2. BACKGROUND PERIPHERAL TECH (X100) */}
      <div className="absolute top-1/4 right-[5%] opacity-10 hidden xl:block">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          <Radiation size={200} className="text-primary" />
        </motion.div>
      </div>
      <div className="absolute bottom-1/4 left-[5%] opacity-10 hidden xl:block">
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        >
          <Cpu size={250} className="text-accent" />
        </motion.div>
      </div>

      <div className="max-w-[1700px] mx-auto text-center perspective-3000">
        <motion.div
          initial={{ opacity: 0, scale: 0.6, rotateX: 60, z: -800 }}
          whileInView={{ opacity: 1, scale: 1, rotateX: 0, z: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 2, type: "spring", bounce: 0.2 }}
          className="glass-card p-24 md:p-60 relative overflow-hidden bg-linear-to-br from-primary/30 via-primary/10 to-accent/30 border-white/20 shadow-[0_0_250px_rgba(59,130,246,0.4)]"
        >
          {/* Kinetic Energy Rain (Enhanced) */}
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            {[...Array(50)].map((_, i) => (
              <motion.div
                key={`rain-x-${i}`}
                initial={{ y: "-100%" }}
                animate={{ y: "200%" }}
                transition={{
                  duration: Math.random() * 3 + 2,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute w-px h-80 bg-linear-to-b from-primary via-accent to-transparent"
                style={{ left: `${i * 2}%` }}
              />
            ))}
          </div>

          <div className="space-y-32 relative z-10 preserve-3d">
            {/* Massive Tech Core Icon */}
            <motion.div
              whileHover={{ scale: 1.2, rotateY: 360, translateZ: 200 }}
              transition={{ duration: 1.5, type: "spring" }}
              className="w-64 h-64 mx-auto relative group"
            >
              <motion.div
                animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute inset-[-30px] border-4 border-dashed border-primary/40 rounded-[80px]"
              />
              <div className="w-full h-full rounded-[70px] bg-linear-to-br from-primary via-accent to-primary flex items-center justify-center shadow-glow-primary border-4 border-white/20 relative z-10">
                <Rocket size={150} className="text-white drop-shadow-2xl" />
              </div>
            </motion.div>

            <div className="space-y-12">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="flex items-center justify-center gap-6"
              >
                <div className="w-16 h-px bg-primary" />
                <span className="text-primary font-black uppercase tracking-[1em] text-sm text-glow">
                  Final_Directive_v2026
                </span>
                <div className="w-16 h-px bg-primary" />
              </motion.div>

              <h2 className="text-[100px] md:text-[220px] font-black text-white font-heading -tracking-widest leading-[0.55] italic uppercase select-none">
                CRITICAL <br /> <span className="text-glow">LAUNCH</span>
              </h2>

              <p className="text-primary-foreground text-5xl font-black max-w-5xl mx-auto uppercase tracking-[0.2em] italic pt-16 bg-white/5 backdrop-blur-xl py-10 rounded-[40px] border border-white/10">
                GIA NHẬP KỶ NGUYÊN <br /> SỐ 2026 NGAY BÂY GIỜ
              </p>
            </div>

            {/* TITAN BUTTONS (X100) */}
            <div className="flex flex-col xl:flex-row justify-center gap-16 pt-24">
              <motion.button
                whileHover={{
                  scale: 1.15,
                  rotateY: 15,
                  z: 200,
                  boxShadow: "0 50px 150px -20px rgba(59, 130, 246, 0.8)",
                }}
                whileTap={{ scale: 0.95 }}
                className="btn-cinematic h-44 px-32 text-5xl flex items-center gap-12 group border-4 border-white/20"
              >
                <Smartphone
                  size={60}
                  className="group-hover:scale-125 transition-transform"
                />
                <span>APP_STORE</span>
                <ChevronRight size={60} />
              </motion.button>

              <motion.button
                whileHover={{
                  scale: 1.15,
                  rotateY: -15,
                  z: 200,
                  boxShadow: "0 50px 150px -20px rgba(255, 255, 255, 0.4)",
                }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-black h-44 px-32 rounded-[50px] font-black text-5xl flex items-center gap-12 hover:bg-primary hover:text-white transition-all duration-700 border-8 border-black/5 relative overflow-hidden group shadow-3xl"
              >
                <div className="absolute inset-0 bg-primary/20 -translate-x-full group-hover:translate-x-0 transition-transform duration-1000" />
                <Download
                  size={60}
                  className="relative z-10 group-hover:scale-125 transition-transform"
                />
                <span className="relative z-10">GOOGLE_PLAY</span>
                <ChevronRight size={60} className="relative z-10" />
              </motion.button>
            </div>
          </div>

          {/* Stage floor light reflection */}
          <div className="absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[150%] h-[300px] bg-primary/20 blur-[150px] rounded-full -z-5" />
        </motion.div>
      </div>

      {/* Floating Meta Data */}
      <div className="absolute bottom-20 right-20 flex flex-col items-end opacity-20 gap-4 text-primary">
        <Radio size={48} className="animate-pulse" />
        <span className="text-[10px] font-black uppercase tracking-[0.8em] [writing-mode:vertical-lr]">
          SIGNAL_BROADCAST_ON
        </span>
      </div>
    </section>
  );
}
