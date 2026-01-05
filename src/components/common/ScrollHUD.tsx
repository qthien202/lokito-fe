"use client";

import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function ScrollHUD() {
  const [mounted, setMounted] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      const sections = ["hero", "features", "ecosystem", "tech", "download"];
      const reversedSections = [...sections].reverse();
      for (const section of reversedSections) {
        const el = document.getElementById(section);
        if (el && el.getBoundingClientRect().top < window.innerHeight / 2) {
          setActiveSection(section);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const sections = [
    { id: "hero", label: "01" },
    { id: "features", label: "02" },
    { id: "ecosystem", label: "03" },
    { id: "tech", label: "04" },
    { id: "download", label: "05" },
  ];

  if (!mounted) return null;

  return (
    <div className="fixed right-12 top-1/2 -translate-y-1/2 z-100 hidden xl:flex flex-col items-center gap-10">
      <div className="flex flex-col gap-6">
        {sections.map((s) => (
          <button
            key={s.id}
            onClick={() =>
              document
                .getElementById(s.id)
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="group relative flex items-center justify-end gap-4"
          >
            <span
              className={`text-[10px] font-black tracking-widest transition-all duration-500 ${
                activeSection === s.id
                  ? "text-primary opacity-100 translate-x-0"
                  : "opacity-0 translate-x-4 group-hover:opacity-40 group-hover:translate-x-2"
              }`}
            >
              {s.id.toUpperCase()}
            </span>
            <div
              className={`w-3 h-3 rounded-full border-2 transition-all duration-500 scale-100 ${
                activeSection === s.id
                  ? "bg-primary border-primary scale-125 shadow-glow-primary"
                  : "border-foreground/20 group-hover:border-primary/40"
              }`}
            />
          </button>
        ))}
      </div>

      <div className="relative w-1 h-64 bg-foreground/5 dark:bg-white/5 rounded-full overflow-hidden">
        <motion.div
          style={{ scaleY }}
          className="absolute top-0 left-0 w-full h-full bg-linear-to-b from-primary to-accent origin-top shadow-glow-primary"
        />
      </div>

      <div className="flex flex-col items-center gap-2 opacity-20">
        <div className="w-1.5 h-1.5 rounded-full bg-foreground animate-pulse" />
        <span className="text-[10px] font-black uppercase tracking-[0.5em] [writing-mode:vertical-lr]">
          System_Sync
        </span>
      </div>
    </div>
  );
}
