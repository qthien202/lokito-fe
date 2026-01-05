"use client";

import { useState, useEffect, useRef } from "react";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import ScrollHUD from "@/components/common/ScrollHUD";
import CustomCursor from "@/components/common/CustomCursor";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  AnimatePresence,
} from "framer-motion";
import {
  Users,
  Fingerprint,
  Rocket,
  Heart,
  Star,
  ShieldCheck,
  Zap,
  Activity,
  Orbit,
  Command,
  Globe,
  Layers,
} from "lucide-react";
import Image from "next/image";

export default function About() {
  const [mounted, setMounted] = useState(false);
  const [lang, setLang] = useState<"vi" | "en">("vi");
  const containerRef = useRef(null);

  useEffect(() => setMounted(true), []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const springConfig = { stiffness: 100, damping: 30 };
  const heroScale = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [1, 1.5]),
    springConfig
  );
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  if (!mounted) return null;

  const t = {
    vi: {
      nav: {
        home: "Trang chủ",
        features: "Tính năng",
        ecosystem: "Hệ sinh thái",
        tech: "Công nghệ",
        download: "Bắt đầu",
      },
      tag: "THE LOKITO CHRONICLES",
      hero: "CHÚNG TÔI KHÔNG CHỈ XÂY DỰNG APP, CHÚNG TÔI KIẾN TẠO MỘT THỰC TẠI MỚI.",
      vision: "TẦM NHÌN NEURAL",
      visionDesc:
        "Tại Lokito, chúng tôi tin rằng công nghệ không nên làm mờ đi nhân cách, mà phải tôn vinh nó qua những giao diện tinh tế và bảo mật tuyệt đối. Chúng tôi đang phá bỏ rào cản giữa con người và thế giới số.",
      stats: [
        { label: "Neural Nodes Connected", value: "1.2M+", icon: Activity },
        { label: "Global Regions", value: "45+", icon: Globe },
        { label: "User Satisfaction", value: "98%", icon: Star },
      ],
      values: [
        {
          icon: Heart,
          title: "EXPERIENCE FIRST",
          desc: "Mọi pixel đều được tính toán để mang lại cảm xúc tích cực và sự mượt mà tuyệt đối.",
        },
        {
          icon: ShieldCheck,
          title: "IDENTITY FORTRRESS",
          desc: "Dữ liệu của bạn là của bạn. Chúng tôi chỉ xây dựng pháo đài bảo mật đa tầng để bảo vệ nó.",
        },
        {
          icon: Star,
          title: "INFINITE GENESIS",
          desc: "Luôn dẫn đầu xu hướng thiết kế và công nghệ của tương lai, không bao giờ dừng lại.",
        },
      ],
    },
    en: {
      nav: {
        home: "Home",
        features: "Features",
        ecosystem: "Ecosystem",
        tech: "Technology",
        download: "Start Now",
      },
      tag: "THE LOKITO CHRONICLES",
      hero: "WE DON'T JUST BUILD APPS, WE ARCHITECT A NEW REALITY.",
      vision: "NEURAL VISION",
      visionDesc:
        "At Lokito, we believe technology shouldn't overshadow humanity—it should celebrate it through elegant interfaces and absolute security. We are dissolving the boundary between human and digital.",
      stats: [
        { label: "Neural Nodes Connected", value: "1.2M+", icon: Activity },
        { label: "Global Regions", value: "45+", icon: Globe },
        { label: "User Satisfaction", value: "98%", icon: Star },
      ],
      values: [
        {
          icon: Heart,
          title: "EXPERIENCE FIRST",
          desc: "Every pixel is calculated to inspire absolute positive emotions and precision.",
        },
        {
          icon: ShieldCheck,
          title: "IDENTITY FORTRESS",
          desc: "Your data is yours. We just build the multi-layered fortress to protect it.",
        },
        {
          icon: Star,
          title: "INFINITE GENESIS",
          desc: "Always leading the trends in future design and technology, never stopping.",
        },
      ],
    },
  }[lang];

  return (
    <main
      ref={containerRef}
      className="relative bg-background overflow-x-hidden"
    >
      <CustomCursor />
      <ScrollHUD />
      <Navbar lang={lang} setLang={setLang} t={t} />

      {/* 1. Cinematic Story Hero */}
      <section
        id="hero"
        className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-40 pb-20 overflow-hidden"
      >
        {/* Cinematic Backdrop */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,var(--color-primary),transparent_70%)] opacity-10 animate-pulse-slow" />
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5"
          >
            <div className="w-[1200px] h-[1200px] border-[50px] border-dashed border-primary/20 rounded-full" />
          </motion.div>
        </div>

        <motion.div
          style={{ scale: heroScale, opacity: heroOpacity }}
          className="text-center space-y-12 max-w-7xl relative z-10"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center gap-6"
          >
            <div className="w-12 h-px bg-primary/40" />
            <span className="text-primary font-black uppercase tracking-[1em] text-xs">
              {t.tag}
            </span>
            <div className="w-12 h-px bg-primary/40" />
          </motion.div>

          <h1 className="text-[100px] md:text-[220px] font-black font-heading tracking-[-0.08em] leading-[0.6] italic text-glow uppercase">
            STORY <br /> <span className="text-foreground">ALPHA</span>
          </h1>

          <p className="text-3xl md:text-5xl text-foreground font-black max-w-5xl mx-auto leading-tight italic border-l-[20px] border-primary pl-16 text-left opacity-90 uppercase tracking-tighter">
            {t.hero}
          </p>
        </motion.div>

        {/* Floating Peripheral HUD */}
        <div className="absolute bottom-20 left-20 hidden lg:block opacity-20">
          <div className="flex flex-col gap-4">
            <div className="w-1 h-32 bg-linear-to-b from-primary to-transparent" />
            <span className="text-xs font-black uppercase tracking-[1em] [writing-mode:vertical-lr]">
              Establishment_2024
            </span>
          </div>
        </div>
      </section>

      {/* 2. Kinetic Impact Stats */}
      <section
        id="features"
        className="py-40 px-6 max-w-[1700px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-16 perspective-3000"
      >
        {t.stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, rotateY: 45, translateZ: -200 }}
            whileInView={{ opacity: 1, rotateY: 0, translateZ: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05, translateZ: 100, rotateY: 10 }}
            transition={{ duration: 1, delay: i * 0.2, type: "spring" }}
            className="glass-card p-20 flex flex-col items-center text-center space-y-10 group border-foreground/5 dark:border-white/5 bg-linear-to-br from-foreground/5 to-transparent cursor-none preserve-3d"
          >
            <div className="w-24 h-24 rounded-[32px] bg-primary/10 flex items-center justify-center text-primary shadow-glow-primary group-hover:bg-primary group-hover:text-white transition-all duration-700">
              <stat.icon size={48} />
            </div>
            <div className="space-y-4">
              <h2 className="text-8xl font-black font-heading text-glow tracking-tighter italic">
                {stat.value}
              </h2>
              <p className="text-sm font-black uppercase tracking-[0.5em] opacity-40">
                {stat.label}
              </p>
            </div>
            <div className="w-full h-1 bg-foreground/5 dark:bg-white/5 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                transition={{ duration: 2, delay: i * 0.3 }}
                className="h-full bg-primary"
              />
            </div>
          </motion.div>
        ))}
      </section>

      {/* 3. Deep Vision Content */}
      <section id="ecosystem" className="py-60 px-8 max-w-[1700px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-40 items-center">
          <div className="space-y-24 preserve-3d">
            <div className="space-y-12">
              <motion.div
                initial={{ opacity: 0, x: -100 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="flex items-center gap-6"
              >
                <div className="w-16 h-1.5 bg-primary rounded-full" />
                <span className="text-primary font-black uppercase tracking-[1em] text-xs">
                  {t.vision}
                </span>
              </motion.div>

              <h2 className="text-[80px] md:text-[140px] font-black font-heading tracking-tighter leading-[0.7] italic text-foreground uppercase">
                THE <br /> <span className="text-glow">EVOLUTION</span>
              </h2>

              <p className="text-3xl font-bold text-text-muted leading-relaxed italic border-l-[16px] border-primary pl-16 opacity-80">
                {t.visionDesc}
              </p>
            </div>

            <div className="space-y-12">
              {t.values.map((val, i) => (
                <motion.div
                  key={i}
                  whileHover={{ x: 20, scale: 1.02 }}
                  className="flex gap-12 group glass-card p-10 border-foreground/5 dark:border-white/5 bg-linear-to-r from-foreground/[0.03] to-transparent"
                >
                  <div className="w-24 h-24 shrink-0 rounded-[32px] bg-primary/10 flex items-center justify-center text-primary border border-primary/20 group-hover:bg-primary group-hover:text-white transition-all shadow-xl group-hover:rotate-12">
                    <val.icon size={40} />
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-4xl font-black font-heading tracking-tight italic">
                      {val.title}
                    </h4>
                    <p className="text-xl text-text-muted font-bold opacity-60 leading-relaxed italic">
                      {val.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Epic Visual Stage */}
          <div className="relative aspect-square perspective-2000">
            <div className="absolute inset-0 bg-linear-to-tr from-primary/40 via-accent/20 to-transparent blur-[150px] animate-pulse"></div>
            <motion.div
              animate={{ rotateY: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="relative h-full w-full preserve-3d flex items-center justify-center"
            >
              {/* 3D Glass Stack */}
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  style={{ translateZ: i * 80 - 160 }}
                  className="absolute inset-0 glass rounded-[100px] border-white/20 opacity-10"
                />
              ))}

              <div className="relative z-10 w-3/4 h-3/4 glass rounded-[80px] border-primary/40 flex flex-col items-center justify-center p-20 shadow-[0_0_150px_rgba(59,130,246,0.5)] overflow-hidden scale-110">
                <motion.div
                  animate={{ scale: [1, 1.2, 1], rotate: [0, 360] }}
                  transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute inset-0 opacity-10"
                >
                  <Orbit size={500} className="text-primary" />
                </motion.div>

                <div className="relative space-y-10 text-center">
                  <Fingerprint
                    size={120}
                    className="text-white shadow-glow-primary mx-auto"
                  />
                  <div className="space-y-4">
                    <div className="w-24 h-2 bg-primary mx-auto rounded-full" />
                    <h3 className="text-5xl font-black text-white italic tracking-tighter leading-none">
                      NEURAL <br /> IDENTITY
                    </h3>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. Team / Neural Nodes Section Placeholder */}
      <section id="tech" className="py-80 px-8 text-center space-y-32">
        <div className="space-y-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="text-primary font-black uppercase tracking-[1em] text-xs"
          >
            The Core Engine
          </motion.div>
          <h2 className="text-[100px] md:text-[180px] font-black font-heading tracking-tighter leading-none italic uppercase text-foreground">
            DREAM <br /> <span className="text-glow">BUILDERS</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {[1, 2, 3, 4].map((i) => (
            <motion.div
              key={i}
              whileHover={{ y: -20, rotateX: 10 }}
              className="glass-card p-12 space-y-8 border-foreground/5 dark:border-white/5 group bg-linear-to-br from-foreground/5 to-transparent"
            >
              <div className="w-32 h-32 mx-auto rounded-[40px] bg-linear-to-br from-primary to-accent p-1 shadow-glow-primary group-hover:rotate-12 transition-transform">
                <div className="w-full h-full bg-background rounded-[38px] flex items-center justify-center font-black text-4xl">
                  L
                </div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-black italic">Architect_{i}</div>
                <div className="text-[10px] font-black uppercase tracking-[0.4em] opacity-40">
                  Neural Designer
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
