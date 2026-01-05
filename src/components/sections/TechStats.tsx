"use client";

import { motion } from "framer-motion";

interface TechStatsProps {
  t: any;
}

export default function TechStats({ t }: TechStatsProps) {
  return (
    <section
      id="tech"
      className="py-80 px-6 max-w-[1400px] mx-auto text-center space-y-40"
    >
      <div className="space-y-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="text-primary font-black uppercase tracking-[0.8em] text-xs"
        >
          Terminal Dashboard
        </motion.div>
        <h2 className="text-6xl md:text-[120px] font-black font-heading tracking-tight leading-none italic uppercase text-foreground">
          {t.tech.title}
        </h2>
        <p className="text-3xl font-medium text-text-muted max-w-2xl mx-auto italic">
          {t.tech.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-16 relative perspective-2000">
        {/* Central Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1/2 h-full bg-primary/10 blur-[200px] -z-10" />

        {t.tech.stats.map((stat: any, i: number) => (
          <motion.div
            key={i}
            initial={{
              opacity: 0,
              x: i === 0 ? -100 : i === 2 ? 100 : 0,
              y: 50,
            }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true }}
            whileHover={{
              scale: 1.1,
              rotateX: i === 0 ? 10 : i === 2 ? -10 : 0,
              rotateY: 10,
              translateY: -20,
              z: 100,
            }}
            className="glass p-20 rounded-[60px] space-y-8 flex flex-col items-center border-foreground/5 dark:border-white/5 bg-linear-to-br from-foreground/5 to-transparent cursor-none preserve-3d group"
          >
            <div className="w-24 h-24 bg-primary/10 rounded-[32px] flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-700 shadow-2xl">
              <stat.icon size={48} />
            </div>
            <div className="space-y-2 translate-z-[50px]">
              <h4 className="text-7xl font-black font-heading text-glow tracking-tighter italic">
                {stat.value}
              </h4>
              <p className="text-xs font-black uppercase tracking-[0.4em] opacity-40">
                {stat.label}
              </p>
            </div>

            {/* Animated HUD line */}
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              className="h-px bg-linear-to-r from-transparent via-primary to-transparent opacity-20"
            />
          </motion.div>
        ))}
      </div>

      {/* Floating Engine Label */}
      <div className="pt-20 opacity-20 flex flex-col items-center gap-4">
        <div className="w-px h-20 bg-linear-to-b from-primary to-transparent" />
        <span className="text-xs font-black uppercase tracking-[1em] text-foreground">
          Lokito Engine 2026
        </span>
      </div>
    </section>
  );
}
