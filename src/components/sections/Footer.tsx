"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Command,
  Activity,
  Zap,
  Shield,
  Sparkles,
  Terminal,
} from "lucide-react";

export default function Footer() {
  const pathname = usePathname();

  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    section: string
  ) => {
    if (pathname === "/") {
      e.preventDefault();
      const element = document.querySelector(section);
      if (element) {
        window.scrollTo({
          top: element.getBoundingClientRect().top + window.scrollY - 100,
          behavior: "smooth",
        });
      }
    }
  };

  return (
    <footer className="py-60 px-8 relative overflow-hidden bg-background border-t-8 border-primary/20">
      {/* 1. Cinematic Background layers */}
      <div className="absolute inset-0 -z-10 pointer-events-none opacity-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,var(--color-primary),transparent_70%)] opacity-30" />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-20%] left-[-10%] opacity-10"
        >
          <div className="w-[1000px] h-[1000px] border-[40px] border-primary/10 rounded-full" />
        </motion.div>
      </div>

      <div className="max-w-[1700px] mx-auto space-y-40 relative z-10">
        {/* BIG BRANDING HEADER */}
        <div className="flex flex-col lg:flex-row justify-between items-end gap-20">
          <div className="space-y-12 max-w-2xl">
            <Link href="/" className="flex items-center gap-8 group">
              <div className="w-24 h-24 bg-linear-to-br from-primary to-accent text-white rounded-[32px] flex items-center justify-center font-black text-5xl shadow-glow-primary transition-all group-hover:rotate-12 group-hover:scale-110">
                L
              </div>
              <div className="flex flex-col">
                <span className="text-7xl font-black font-heading tracking-tighter text-foreground uppercase italic leading-none">
                  Lokito
                </span>
                <span className="text-xs font-black tracking-[1em] text-primary uppercase mt-2">
                  Next_Gen_Social_OS
                </span>
              </div>
            </Link>
            <p className="text-4xl font-bold leading-tight text-text-muted italic border-l-[12px] border-primary pl-16 opacity-80">
              "We architecturalize the next aesthetic era of social interaction,
              empowering every connection."
            </p>
          </div>

          <div className="flex gap-10 opacity-20 hidden xl:flex">
            <div className="flex flex-col items-center gap-4">
              <div className="w-1 h-20 bg-linear-to-b from-primary to-transparent" />
              <span className="text-[10px] font-black uppercase tracking-[0.5em] [writing-mode:vertical-lr]">
                Node_A102
              </span>
            </div>
            <div className="flex flex-col items-center gap-4">
              <div className="w-1 h-20 bg-linear-to-b from-accent to-transparent" />
              <span className="text-[10px] font-black uppercase tracking-[0.5em] [writing-mode:vertical-lr]">
                System_Sync
              </span>
            </div>
          </div>
        </div>

        {/* HUD Navigation Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-20 border-y-2 border-foreground/5 py-32">
          {/* Section 1: Discover */}
          <div className="space-y-12">
            <div className="flex items-center gap-4">
              <Zap size={20} className="text-primary" />
              <h4 className="text-sm font-black uppercase tracking-[0.4em] text-foreground">
                Discovery_Hub
              </h4>
            </div>
            <div className="flex flex-col gap-6 text-xl font-black italic text-text-muted">
              {["Home", "Features", "Ecosystem", "Tech"].map((label, i) => (
                <Link
                  key={label}
                  href={`/#${label.toLowerCase()}`}
                  onClick={(e) => scrollToSection(e, `#${label.toLowerCase()}`)}
                  className="hover:text-primary transition-all hover:translate-x-4 flex items-center gap-4 group"
                >
                  <span className="text-[10px] font-mono opacity-20 group-hover:opacity-100 transition-opacity">
                    0{i + 1}
                  </span>
                  {label}
                </Link>
              ))}
            </div>
          </div>

          {/* Section 2: Company */}
          <div className="space-y-12">
            <div className="flex items-center gap-4">
              <Shield size={20} className="text-primary" />
              <h4 className="text-sm font-black uppercase tracking-[0.4em] text-foreground">
                Mission_Control
              </h4>
            </div>
            <div className="flex flex-col gap-6 text-xl font-black italic text-text-muted">
              {["About Us", "Contact", "Press", "Careers"].map((label) => (
                <Link
                  key={label}
                  href={`/${label.toLowerCase().replace(" ", "-")}`}
                  className={`hover:text-primary transition-all hover:translate-x-4 flex items-center gap-4 ${
                    label === "Careers" || label === "Press"
                      ? "opacity-20 cursor-not-allowed pointer-events-none"
                      : ""
                  }`}
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>

          {/* Section 3: Connect */}
          <div className="space-y-12">
            <div className="flex items-center gap-4">
              <Sparkles size={20} className="text-primary" />
              <h4 className="text-sm font-black uppercase tracking-[0.4em] text-foreground">
                Neural_Sync
              </h4>
            </div>
            <div className="flex flex-col gap-6 text-xl font-black italic text-text-muted">
              {["Twitter / X", "Discord", "GitHub", "LinkedIn"].map((label) => (
                <button
                  key={label}
                  className="text-left hover:text-primary transition-all hover:translate-x-4 flex items-center gap-4 group"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Section 4: Status Monitor */}
          <div className="space-y-12 glass p-10 rounded-[40px] border-primary/20">
            <div className="flex items-center gap-4">
              <Terminal size={20} className="text-primary" />
              <h4 className="text-sm font-black uppercase tracking-[0.4em] text-foreground">
                Dev_Core
              </h4>
            </div>
            <div className="space-y-6">
              <div className="flex justify-between items-center bg-foreground/5 p-4 rounded-xl">
                <span className="text-[10px] font-black uppercase tracking-widest opacity-40 text-foreground text-xs!">
                  System
                </span>
                <span className="text-[10px] font-black text-green-500 uppercase">
                  Operational
                </span>
              </div>
              <div className="flex justify-between items-center bg-foreground/5 p-4 rounded-xl">
                <span className="text-[10px] font-black uppercase tracking-widest opacity-40 text-foreground text-xs!">
                  Latency
                </span>
                <span className="text-[10px] font-black text-primary uppercase">
                  0.002MS
                </span>
              </div>
              <div className="flex justify-between items-center bg-foreground/5 p-4 rounded-xl">
                <span className="text-[10px] font-black uppercase tracking-widest opacity-40 text-foreground text-xs!">
                  Build
                </span>
                <span className="text-[10px] font-black text-foreground/40 uppercase">
                  v2026.04
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom HUD */}
        <div className="pt-20 border-t-2 border-foreground/5 flex flex-col lg:flex-row justify-between items-center gap-10">
          <div className="flex items-center gap-8 text-[10px] font-black uppercase tracking-[1em] text-foreground/30">
            <Activity className="text-primary" size={20} />
            <span>Lokito Inc © 2026</span>
            <div className="w-10 h-px bg-foreground/10" />
            <span>Identity Verified</span>
          </div>
          <div className="text-[10px] font-black uppercase tracking-[0.5em] text-primary bg-primary/5 px-8 py-4 rounded-full border border-primary/20">
            Crafted with Precision_by_Antigravity AI
          </div>
        </div>
      </div>
    </footer>
  );
}
