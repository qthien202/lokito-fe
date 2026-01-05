"use client";

import { useState, useEffect } from "react";
import { motion, useSpring, useTransform } from "framer-motion";
import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import Features from "@/components/sections/Features";
import Ecosystem from "@/components/sections/Ecosystem";
import TechStats from "@/components/sections/TechStats";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/sections/Footer";
import ScrollHUD from "@/components/common/ScrollHUD";
import {
  Bell,
  Shield,
  Camera,
  Zap,
  Globe,
  Layers,
  Activity,
  Smile,
} from "lucide-react";

const translations = {
  vi: {
    nav: {
      home: "Trang chủ",
      features: "Tính năng",
      ecosystem: "Hệ sinh thái",
      tech: "Công nghệ",
      download: "Tải ngay",
    },
    hero: {
      tag: "Trải nghiệm Tương lai ngay hôm nay",
      title: "Kết nối tinh tế, phong cách 2026.",
      desc: "Lokito thiết lập lại định nghĩa về mạng xã hội với thiết kế glassmorphism đỉnh cao và tương tác thời gian thực siêu mượt mà.",
      cta: "Bắt đầu hành trình",
    },
    features: [
      {
        id: "f1",
        title: "Glassmorphism UI",
        desc: "Mê hoặc mọi ánh nhìn với độ trong suốt và chiều sâu hoàn hảo.",
        icon: Camera,
      },
      {
        id: "f2",
        title: "Bảo mật tuyệt đối",
        desc: "Mã hóa đa lớp bảo vệ mọi cuộc trò chuyện của bạn.",
        icon: Shield,
      },
      {
        id: "f3",
        title: "Thông báo thông minh",
        desc: "Không bao giờ bỏ lỡ những khoảnh khắc quan trọng nhất.",
        icon: Bell,
      },
    ],
    ecosystem: {
      title: "Hệ sinh thái Lokito",
      subtitle: "Trải nghiệm đa nền tảng, không giới hạn.",
      items: [
        {
          title: "Mobile App",
          desc: "Trải nghiệm mượt mà trên iOS & Android.",
          icon: Zap,
        },
        {
          title: "Web Platform",
          desc: "Kết nối ngay từ trình duyệt của bạn.",
          icon: Globe,
        },
        {
          title: "Developer SDK",
          desc: "Xây dựng ứng dụng trên nền tảng Lokito.",
          icon: Layers,
        },
      ],
    },
    tech: {
      title: "Công nghệ tiên phong",
      subtitle: "Tốc độ và sự ổn định là ưu tiên hàng đầu.",
      stats: [
        { label: "Thời gian phản hồi", value: "< 50ms", icon: Activity },
        { label: "Bảo mật", value: "AES-256", icon: Shield },
        { label: "Người dùng", value: "1M+", icon: Smile },
      ],
    },
  },
  en: {
    nav: {
      home: "Home",
      features: "Features",
      ecosystem: "Ecosystem",
      tech: "Technology",
      download: "Get App",
    },
    hero: {
      tag: "Experience the Future Today",
      title: "Elegant connection, 2026 style.",
      desc: "Lokito redefined social networking with high-end glassmorphism and real-time interactions for the modern era.",
      cta: "Start Your Journey",
    },
    features: [
      {
        id: "f1",
        title: "Glassmorphism UI",
        desc: "Mesmerize every eye with perfect transparency and depth.",
        icon: Camera,
      },
      {
        id: "f2",
        title: "Ultimate Security",
        desc: "Multi-layer encryption protects your every conversation.",
        icon: Shield,
      },
      {
        id: "f3",
        title: "Smart Alerts",
        desc: "Never miss the moments that matter most.",
        icon: Bell,
      },
    ],
    ecosystem: {
      title: "Lokito Ecosystem",
      subtitle: "Multi-platform experience, no limits.",
      items: [
        {
          title: "Mobile App",
          desc: "Seamless experience on iOS & Android.",
          icon: Zap,
        },
        {
          title: "Web Platform",
          desc: "Connect directly from your browser.",
          icon: Globe,
        },
        {
          title: "Developer SDK",
          desc: "Build apps on Lokito platform.",
          icon: Layers,
        },
      ],
    },
    tech: {
      title: "Pioneer Tech",
      subtitle: "Speed and stability are our top priorities.",
      stats: [
        { label: "Response Time", value: "< 50ms", icon: Activity },
        { label: "Encryption", value: "AES-256", icon: Shield },
        { label: "Active Users", value: "1M+", icon: Smile },
      ],
    },
  },
};

export default function Home() {
  const [lang, setLang] = useState<"vi" | "en">("vi");
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState("home");
  const t = translations[lang];

  useEffect(() => setMounted(true), []);

  const scrollToSection = (
    e: React.MouseEvent<HTMLButtonElement>,
    href: string
  ) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  if (!mounted) return null;

  return (
    <div className="relative min-h-screen bg-background">
      {/* Global Grainy Cinematic Intro Overlay */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="fixed inset-0 bg-black z-120 pointer-events-none flex items-center justify-center"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1 }}
          className="w-20 h-20 bg-primary rounded-3xl flex items-center justify-center font-black text-white text-4xl shadow-glow-primary"
        >
          L
        </motion.div>
      </motion.div>

      <ScrollHUD />
      <Navbar lang={lang} setLang={setLang} t={t} />

      <main className="relative">
        <Hero
          t={t}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          lang={lang}
          scrollToSection={scrollToSection}
        />
        <Features t={t} />
        <Ecosystem t={t} />
        <TechStats t={t} />
        <FinalCTA />
        <Footer />
      </main>

      {/* Cinematic Corner Accents */}
      <div className="fixed top-6 left-6 w-32 h-32 border-t-2 border-l-2 border-primary/20 rounded-tl-3xl pointer-events-none -z-10" />
      <div className="fixed bottom-6 right-6 w-32 h-32 border-b-2 border-r-2 border-primary/20 rounded-br-3xl pointer-events-none -z-10" />
    </div>
  );
}
