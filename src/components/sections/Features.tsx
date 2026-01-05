"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";
import { Sparkles, Zap, Shield, Camera, Cpu, Globe } from "lucide-react";

interface FeaturesProps {
  t: any;
}

export default function Features({ t }: FeaturesProps) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const springConfig = { stiffness: 100, damping: 30 };
  const rotateX = useSpring(
    useTransform(scrollYProgress, [0, 1], [20, -20]),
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
      className="py-80 px-6 max-w-[1600px] mx-auto space-y-48 perspective-3000"
    >
      {/* Cinematic Header */}
      <div className="space-y-12 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="flex items-center gap-6"
        >
          <div className="w-16 h-px bg-primary" />
          <span className="text-primary font-black uppercase tracking-[0.8em] text-sm">
            System Capabilities
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, scale: 0.8, rotateX: 45 }}
          whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, type: "spring" }}
          className="text-[80px] md:text-[160px] font-black font-heading tracking-tighter leading-[0.7] italic text-foreground"
        >
          VÂN HÀNH <br /> <span className="text-glow">TUYỆT ĐỐI</span>
        </motion.h2>

        <p className="text-text-muted text-4xl max-w-4xl font-bold leading-tight italic border-l-[16px] border-primary pl-16">
          Khai phá toàn bộ tiềm năng của mạng xã hội thế hệ mới với các module
          xử lý được tối ưu hóa đến từng nano giây.
        </p>
      </div>

      {/* Grid Features */}
      <motion.div
        style={{ rotateX, scale }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 preserve-3d"
      >
        {t.features.map((f: any, i: number) => (
          <motion.div
            key={f.id}
            initial={{ opacity: 0, y: 150 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: i * 0.15, type: "spring" }}
            whileHover={{
              scale: 1.08,
              translateZ: 100,
              rotateY: i % 2 === 0 ? 5 : -5,
              boxShadow: "0 60px 120px -30px rgba(59, 130, 246, 0.5)",
            }}
            className="glass-card p-20 space-y-12 relative overflow-hidden group border-foreground/5 dark:border-white/5 bg-linear-to-br from-foreground/10 to-transparent cursor-none preserve-3d"
          >
            {/* Dynamic HUD Corner Triggers */}
            <div className="absolute top-0 right-0 w-32 h-32 border-t-4 border-r-4 border-primary opacity-0 group-hover:opacity-100 transition-all duration-700 rounded-tr-[48px] translate-x-16 -translate-y-16 group-hover:translate-x-0 group-hover:translate-y-0" />

            <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/20 blur-[120px] rounded-full group-hover:bg-primary/40 transition-all duration-1000" />

            <div className="w-32 h-32 rounded-[40px] bg-primary/10 flex items-center justify-center text-primary shadow-2xl transition-all duration-1000 group-hover:rotate-y-180 group-hover:scale-125 border border-primary/20">
              <f.icon size={64} strokeWidth={1} />
            </div>

            <div className="space-y-8">
              <h3 className="text-5xl font-black font-heading tracking-tight group-hover:text-primary transition-colors text-foreground italic">
                {f.title}
              </h3>
              <p className="text-text-muted text-2xl leading-relaxed font-bold italic opacity-60 group-hover:opacity-100 transition-opacity">
                {f.desc}
              </p>
            </div>

            {/* Sci-fi Data Label */}
            <div className="pt-16 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-all duration-700 transform translate-y-8 group-hover:translate-y-0">
              <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase tracking-[0.5em] text-primary">
                  Status
                </span>
                <span className="text-xs font-black">NODE_ACTIVE</span>
              </div>
              <div className="w-24 h-px bg-linear-to-r from-primary to-transparent" />
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
