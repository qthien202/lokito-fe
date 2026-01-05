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
  Cpu,
  BrainCircuit,
  Boxes,
} from "lucide-react";
import Image from "next/image";

export default function About() {
  const [mounted, setMounted] = useState(false);
  const [lang, setLang] = useState<"vi" | "en">("vi");
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // FIX: Hydration safe useScroll
  const { scrollYProgress } = useScroll({
    target: mounted ? containerRef : undefined,
    offset: ["start start", "end end"],
  });

  const springConfig = { stiffness: 100, damping: 30 };
  const heroScale = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [1, 1.8]),
    springConfig
  );
  const heroOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);
  const heroZ = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [0, 500]),
    springConfig
  );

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
      tag: "THE NEURAL CHRONICLES v2.0",
      hero: "CHÚNG TÔI KHÔNG XÂY DỰNG CÔNG CỤ, CHÚNG TÔI KIẾN TẠO MỘT TRẠNG THÁI TỒN TẠI MỚI TRÊN KHÔNG GIAN SỐ.",
      vision: "NEURAL_EXPANSION",
      visionDesc:
        "Tại Lokito, chúng tôi tin rằng công nghệ không nên làm mờ đi nhân cách, mà phải tôn vinh nó qua những giao diện tinh tế và bảo mật tuyệt đối. Chúng tôi đang phá bỏ rào cản vật lý giữa con người và thế giới số.",
      stats: [
        { label: "Neural Nodes Active", value: "1.2M+", icon: BrainCircuit },
        { label: "Global Regions Sync", value: "45+", icon: Globe },
        { label: "User Satisfaction index", value: "98%", icon: Star },
      ],
      values: [
        {
          icon: Heart,
          title: "EXPERIENCE_PRESTIGE",
          desc: "Mọi pixel đều được tính toán để mang lại cảm xúc tích cực và sự mượt mà tuyệt đối ở cấp độ thần kinh.",
        },
        {
          icon: ShieldCheck,
          title: "IDENTITY_VAULT",
          desc: "Dữ liệu của bạn là bất khả xâm phạm. Chúng tôi xây dựng các tầng kiến trúc bảo mật zero-trust.",
        },
        {
          icon: Boxes,
          title: "INFINITE_GENESIS",
          desc: "Luôn dẫn đầu xu hướng thiết kế và công nghệ của tương lai, không bao giờ dừng lại ở giới hạn hiện tại.",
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
      tag: "THE NEURAL CHRONICLES v2.0",
      hero: "WE DON'T BUILD TOOLS, WE ARCHITECT A NEW STATE OF DIGITAL EXISTENCE.",
      vision: "NEURAL_EXPANSION",
      visionDesc:
        "At Lokito, we believe technology shouldn't overshadow humanity—it should celebrate it through elegant interfaces and absolute security. We are dissolving the physical boundary between human and digital.",
      stats: [
        { label: "Neural Nodes Active", value: "1.2M+", icon: BrainCircuit },
        { label: "Global Regions Sync", value: "45+", icon: Globe },
        { label: "User Satisfaction index", value: "98%", icon: Star },
      ],
      values: [
        {
          icon: Heart,
          title: "EXPERIENCE_PRESTIGE",
          desc: "Every pixel is calculated to inspire absolute positive emotions and precision at a neural level.",
        },
        {
          icon: ShieldCheck,
          title: "IDENTITY_VAULT",
          desc: "Your data is inviolable. We build deep zero-trust security architectures to protect it.",
        },
        {
          icon: Boxes,
          title: "INFINITE_GENESIS",
          desc: "Always leading the trends in future design and technology, never stopping at current limits.",
        },
      ],
    },
  }[lang];

  return (
    <main
      ref={containerRef}
      className="relative bg-background overflow-x-hidden perspective-3000"
    >
      <CustomCursor />
      <ScrollHUD />
      <Navbar lang={lang} setLang={setLang} t={t} />

      {/* 1. CINEMATIC STORY HERO (X100) */}
      <section
        id="hero"
        className="relative h-[120vh] flex flex-col items-center justify-center px-8 pt-40 pb-20 overflow-hidden"
      >
        {/* Cinematic Backdrop */}
        <div className="absolute inset-0 -z-10 bg-linear-to-b from-primary/5 via-transparent to-transparent">
          <div className="light-leak opacity-30" />
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10"
          >
            <div className="w-[1500px] h-[1500px] border-80 border-dashed border-primary/10 rounded-full" />
          </motion.div>

          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,var(--color-primary),transparent_80%)] opacity-20" />
        </div>

        <motion.div
          style={{ scale: heroScale, opacity: heroOpacity, translateZ: heroZ }}
          className="text-center space-y-16 max-w-[1700px] relative z-10 preserve-3d"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center justify-center gap-12"
          >
            <div className="w-24 h-px bg-primary" />
            <span className="text-primary font-black uppercase tracking-[1.5em] text-sm text-glow">
              {t.tag}
            </span>
            <div className="w-24 h-px bg-primary" />
          </motion.div>

          <h1 className="text-[140px] md:text-[280px] font-black font-heading -tracking-widest leading-[0.5] italic text-glow uppercase select-none">
            GENESIS <br /> <span className="text-foreground">STORY</span>
          </h1>

          <p className="text-4xl md:text-6xl text-foreground font-black max-w-6xl mx-auto leading-tight italic border-l-40 border-primary pl-20 text-left opacity-90 uppercase tracking-tighter shadow-glow-primary bg-background/50 backdrop-blur-xl p-10 rounded-r-[60px]">
            {t.hero}
          </p>
        </motion.div>

        {/* Floating Peripheral HUD */}
        <div className="absolute bottom-20 left-20 hidden lg:block opacity-40">
          <div className="flex items-center gap-10">
            <div className="w-1 h-48 bg-linear-to-b from-primary to-transparent" />
            <div className="flex flex-col gap-4">
              <span className="text-[10px] font-black uppercase tracking-[1em] [writing-mode:vertical-lr] text-primary">
                Est_2024_Module_01
              </span>
              <div className="w-2 h-2 rounded-full bg-primary animate-ping" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. KINETIC IMPACT STATS (X100) */}
      <section
        id="features"
        className="py-60 px-8 max-w-[1800px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-24 perspective-3000"
      >
        {t.stats.map((stat, i) => (
          <motion.div
            key={`about-stat-${i}`}
            initial={{ opacity: 0, rotateX: 45, y: 100 }}
            whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.1, translateZ: 150, rotateY: 15 }}
            transition={{ duration: 1.2, delay: i * 0.2, type: "spring" }}
            className="glass-card p-24 flex flex-col items-center text-center space-y-12 group border-foreground/5 dark:border-white/5 bg-linear-to-br from-foreground/[0.05] to-transparent cursor-none preserve-3d"
          >
            <div className="w-32 h-32 rounded-[40px] bg-primary/10 flex items-center justify-center text-primary shadow-glow-primary group-hover:bg-primary group-hover:text-white transition-all duration-1000 group-hover:rotate-y-180 border border-primary/20">
              <stat.icon size={60} strokeWidth={1} />
            </div>
            <div className="space-y-6">
              <h2 className="text-9xl font-black font-heading text-glow tracking-tighter italic leading-none">
                {stat.value}
              </h2>
              <p className="text-[10px] font-black uppercase tracking-[1em] opacity-40 group-hover:opacity-100 transition-opacity">
                {stat.label}
              </p>
            </div>
            <div className="w-full h-2 bg-foreground/10 dark:bg-white/10 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                transition={{ duration: 3, delay: i * 0.4 }}
                className="h-full bg-linear-to-r from-primary to-accent shadow-glow-primary"
              />
            </div>
          </motion.div>
        ))}
      </section>

      {/* 3. DEEP NEURAL EXPANSION (X100) */}
      <section id="ecosystem" className="py-80 px-8 max-w-[1800px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-40 items-center">
          <div className="lg:col-span-6 space-y-32 preserve-3d">
            <div className="space-y-16">
              <motion.div
                initial={{ opacity: 0, x: -150 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="flex items-center gap-10"
              >
                <div className="w-24 h-2 bg-primary rounded-full shadow-glow-primary" />
                <span className="text-primary font-black uppercase tracking-[1.2em] text-sm text-glow">
                  {t.vision}
                </span>
              </motion.div>

              <h2 className="text-[100px] md:text-[180px] font-black font-heading -tracking-tighter leading-[0.6] italic text-foreground uppercase">
                THE <br /> <span className="text-glow">EVOLUTION</span>
              </h2>

              <p className="text-4xl font-black text-foreground max-w-3xl leading-none italic border-l-32 border-primary pl-20 opacity-90 uppercase tracking-tighter">
                {t.visionDesc}
              </p>
            </div>

            <div className="space-y-16">
              {t.values.map((val, i) => (
                <motion.div
                  key={`about-val-${i}`}
                  whileHover={{ x: 30, scale: 1.05, translateZ: 100 }}
                  className="flex gap-14 group glass-card p-14 border-foreground/10 dark:border-white/10 bg-linear-to-r from-foreground/[0.05] to-transparent items-center"
                >
                  <div className="w-28 h-28 shrink-0 rounded-[40px] bg-primary/10 flex items-center justify-center text-primary border-4 border-primary/20 group-hover:bg-primary group-hover:text-white transition-all shadow-3xl group-hover:rotate-12 duration-700">
                    <val.icon size={50} strokeWidth={1} />
                  </div>
                  <div className="space-y-6">
                    <h4 className="text-5xl font-black font-heading tracking-tight italic uppercase">
                      {val.title}
                    </h4>
                    <p className="text-2xl text-text-muted font-bold opacity-70 leading-tight italic uppercase tracking-tighter">
                      {val.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* EPIC NEURAL REACTOR STAGE (X100) */}
          <div className="lg:col-span-6 relative aspect-square flex items-center justify-center perspective-3000">
            <div className="absolute inset-0 bg-linear-to-tr from-primary/30 via-accent/20 to-transparent blur-[200px] animate-pulse"></div>
            <motion.div
              style={{
                rotateY: useTransform(scrollYProgress, [0.4, 0.8], [0, 360]),
              }}
              className="relative h-full w-full preserve-3d flex items-center justify-center"
            >
              {/* Multi-layered Glass Core */}
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={`layer-x-${i}`}
                  style={{ translateZ: i * 120 - 300 }}
                  className="absolute inset-0 glass rounded-[120px] border-white/20 opacity-10"
                />
              ))}

              <div className="relative z-10 w-[85%] h-[85%] glass rounded-[100px] border-primary/40 flex flex-col items-center justify-center p-24 shadow-[0_0_200px_rgba(59,130,246,0.5)] overflow-hidden scale-110">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute -inset-x-full -inset-y-full opacity-10"
                >
                  <Orbit size={1000} className="text-primary" />
                  <Orbit
                    size={800}
                    className="text-accent"
                    style={{ rotate: "90deg" }}
                  />
                </motion.div>

                <div className="relative space-y-16 text-center">
                  <Fingerprint
                    size={200}
                    className="text-white shadow-glow-primary mx-auto animate-pulse"
                  />
                  <div className="space-y-8">
                    <div className="w-32 h-3 bg-primary mx-auto rounded-full shadow-glow-primary" />
                    <h3 className="text-7xl font-black text-white italic tracking-tighter leading-none uppercase">
                      NEURAL <br /> CORE_v2
                    </h3>
                  </div>
                </div>

                <div className="absolute top-12 left-12 flex flex-col gap-2 opacity-20">
                  <div className="flex gap-1">
                    {[...Array(4)].map((_, i) => (
                      <div key={i} className="w-6 h-1 bg-white" />
                    ))}
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-widest">
                    System_Integrated
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. DREAM ARCHITECTS (X100) */}
      <section id="tech" className="py-96 px-8 text-center space-y-48">
        <div className="space-y-16">
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="px-10 py-4 glass border-accent/40 text-accent font-black uppercase tracking-[1em] text-xs inline-block"
          >
            The Core Engine Architects
          </motion.div>
          <h2 className="text-[120px] md:text-[220px] font-black font-heading -tracking-widest leading-[0.5] italic uppercase text-foreground">
            DREAM <br /> <span className="text-glow">BUILDERS</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-14 max-w-[1700px] mx-auto">
          {[1, 2, 3, 4].map((i) => (
            <motion.div
              key={`architect-x-${i}`}
              whileHover={{ y: -30, rotateX: 15, z: 100 }}
              className="glass-card p-16 space-y-12 border-foreground/10 dark:border-white/10 group bg-linear-to-br from-foreground/[0.05] to-transparent cursor-none preserve-3d shadow-3xl"
            >
              <div className="w-48 h-48 mx-auto relative">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 15,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute -inset-6 border-2 border-dashed border-primary/20 rounded-[60px]"
                />
                <div className="w-full h-full bg-linear-to-br from-primary via-accent to-primary p-2 rounded-[50px] shadow-glow-primary group-hover:rotate-12 transition-transform duration-700">
                  <div className="w-full h-full bg-background rounded-[48px] flex items-center justify-center font-black text-6xl italic text-foreground">
                    L
                  </div>
                </div>
              </div>
              <div className="space-y-4 pt-4">
                <div className="text-4xl font-black italic text-foreground tracking-tight uppercase leading-none">
                  Architect_{i}
                </div>
                <div className="flex flex-col items-center gap-2">
                  <span className="text-[10px] font-black uppercase tracking-[0.5em] opacity-30 group-hover:opacity-100 group-hover:text-primary transition-all">
                    NEURAL_DOMAIN_EXP
                  </span>
                  <div className="w-12 h-px bg-primary opacity-20 group-hover:opacity-100" />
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
