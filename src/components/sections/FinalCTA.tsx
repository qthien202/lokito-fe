"use client";

import { motion } from "framer-motion";
import {
  Download,
  Rocket,
  ChevronRight,
  Zap,
  Orbit,
  Command,
} from "lucide-react";

export default function FinalCTA() {
  return (
    <section id="download" className="py-96 px-6 relative overflow-hidden">
      {/* 1. Background Cosmic Event */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.15)_0%,transparent_70%)]" />

      {/* 2. Floating Technical HUDs in Background */}
      <div className="absolute top-1/4 right-10 opacity-10 animate-pulse hidden lg:block">
        <Command size={100} />
      </div>
      <div
        className="absolute bottom-1/4 left-10 opacity-10 animate-pulse hidden lg:block"
        style={{ animationDelay: "2s" }}
      >
        <Orbit size={100} />
      </div>

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.7, rotateX: 60, z: -500 }}
          whileInView={{ opacity: 1, scale: 1, rotateX: 0, z: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, type: "spring", bounce: 0.3 }}
          className="glass-card p-24 md:p-40 text-center relative overflow-hidden bg-linear-to-br from-primary/20 via-primary/5 to-accent/20 border-white/20 shadow-[0_0_150px_rgba(59,130,246,0.25)] perspective-2000"
        >
          {/* Animated Matrix Particles */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            {[...Array(30)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ y: "-100%" }}
                animate={{ y: "200%" }}
                transition={{
                  duration: Math.random() * 4 + 4,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute w-px h-64 bg-linear-to-b from-primary to-transparent"
                style={{ left: `${i * 3.3}%` }}
              />
            ))}
          </div>

          <div className="space-y-20 relative z-10">
            <motion.div
              animate={{ y: [0, -30, 0], rotate: [0, 10, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="w-48 h-48 mx-auto rounded-[60px] bg-linear-to-br from-primary via-accent to-primary flex items-center justify-center shadow-[0_0_80px_rgba(59,130,246,0.6)] border-4 border-white/20"
            >
              <Rocket size={100} className="text-white drop-shadow-2xl" />
            </motion.div>

            <div className="space-y-8">
              <h2 className="text-7xl md:text-[180px] font-black text-white font-heading tracking-[-0.08em] leading-[0.65] italic uppercase">
                CRITICAL <br /> <span className="text-glow">LAUNCH</span>
              </h2>
              <p className="text-primary-foreground/70 text-4xl font-black max-w-4xl mx-auto uppercase tracking-[0.4em] italic pt-10">
                GIA NHẬP KỶ NGUYÊN <br /> SỐ 2026 NGAY BÂY GIỜ
              </p>
            </div>

            <div className="flex flex-col xl:flex-row justify-center gap-14 pt-16">
              <motion.button
                whileHover={{ scale: 1.1, rotateY: 20, z: 100 }}
                className="btn-cinematic h-32 px-24 text-4xl flex items-center gap-10 shadow-[0_0_100px_rgba(59,130,246,0.7)] border-2 border-white/20"
              >
                <Zap size={48} /> APP STORE <ChevronRight size={48} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1, rotateY: -20, z: 100 }}
                className="bg-white text-black h-32 px-24 rounded-[32px] font-black text-4xl flex items-center gap-10 hover:shadow-[0_0_100px_rgba(255,255,255,0.5)] transition-all border-4 border-black/5"
              >
                <Download size={48} /> GOOGLE PLAY <ChevronRight size={48} />
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
