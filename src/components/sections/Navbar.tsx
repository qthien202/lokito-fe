"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  Sun,
  Moon,
  Globe,
  Download,
  Menu,
  X,
  Command,
  Activity,
  Terminal,
} from "lucide-react";
import { useTheme } from "next-themes";
import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";

interface NavbarProps {
  lang: "vi" | "en";
  setLang: (lang: "vi" | "en") => void;
  t: any;
}

export default function Navbar({ lang, setLang, t }: NavbarProps) {
  const { theme, setTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: t.nav.home || "Trang chủ", href: "/", section: "#hero" },
    { name: t.nav.features || "Tính năng", href: "/", section: "#features" },
    {
      name: t.nav.ecosystem || "Hệ sinh thái",
      href: "/",
      section: "#ecosystem",
    },
    { name: t.nav.tech || "Công nghệ", href: "/", section: "#tech" },
  ];

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    section: string
  ) => {
    if (pathname === href) {
      e.preventDefault();
      const element = document.querySelector(section);
      if (element) {
        const offset = 100;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = element.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        window.scrollTo({ top: elementPosition - offset, behavior: "smooth" });
      }
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-100 transition-all duration-700 ${
          scrolled
            ? "py-4 px-6 lg:px-12 bg-background/50 backdrop-blur-3xl border-b border-white/5 shadow-2xl"
            : "py-10 px-8 lg:px-20 bg-transparent"
        }`}
      >
        <div className="max-w-[1700px] mx-auto flex justify-between items-center">
          {/* 1. Kinetic Logo HUD */}
          <Link href="/" className="flex items-center gap-6 group scale-110">
            <motion.div
              whileHover={{ rotateY: 180, scale: 1.1 }}
              className="w-16 h-16 bg-linear-to-br from-primary to-accent text-white rounded-[24px] flex items-center justify-center font-black text-3xl shadow-[0_0_40px_rgba(59,130,246,0.5)] transition-all preserve-3d"
            >
              <div className="backface-hidden">L</div>
              <div className="absolute inset-0 flex items-center justify-center rotate-y-180 backface-hidden">
                <Command size={28} />
              </div>
            </motion.div>
            <div className="flex flex-col">
              <span className="text-3xl font-black tracking-[-0.05em] font-heading leading-none text-foreground uppercase italic">
                Lokito
              </span>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black tracking-[0.6em] uppercase opacity-40 text-foreground">
                  Future_OS
                </span>
                <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              </div>
            </div>
          </Link>

          {/* 2. Desktop Navigation Center */}
          <div className="hidden lg:flex items-center gap-4 glass p-2 rounded-[32px] border-primary/20 bg-foreground/[0.03] dark:bg-white/[0.03]">
            {navLinks.map((link) => (
              <Link
                key={link.section}
                href={link.href}
                onClick={(e: any) => handleNavClick(e, link.href, link.section)}
                className="px-8 py-3 rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] opacity-50 hover:opacity-100 hover:bg-primary/10 hover:text-primary transition-all font-body relative group"
              >
                {link.name}
                <motion.div
                  layoutId="nav-dot"
                  className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full scale-0 group-hover:scale-100 transition-transform"
                />
              </Link>
            ))}
          </div>

          {/* 3. Terminal Controls */}
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex glass p-2 rounded-[24px] items-center gap-2 border-primary/20">
              <button
                onClick={() => setLang(lang === "vi" ? "en" : "vi")}
                className="px-5 py-2.5 rounded-xl text-[10px] font-black transition-all hover:bg-primary/20 hover:text-primary flex items-center gap-3"
              >
                <Globe size={16} />
                {lang.toUpperCase()}
              </button>
              <div className="w-px h-8 bg-foreground/10 dark:bg-white/10" />
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="w-12 h-12 rounded-xl flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-all active:scale-90"
              >
                {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            </div>

            <button className="hidden md:flex btn-cinematic px-10 py-5 group">
              <Download
                size={20}
                className="group-hover:translate-y-1 transition-transform"
              />
              <span className="font-black text-xs tracking-widest">
                {t.nav.download}
              </span>
              <div className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
            </button>

            {/* Mobile Menu Trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-14 h-14 glass rounded-[24px] flex items-center justify-center border-primary/20"
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Cinematic Scroll Indicator (Subtle) */}
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-linear-to-r from-transparent via-primary/30 to-transparent" />
      </nav>

      {/* 4. Full-Screen Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="fixed inset-0 z-90 bg-background/95 backdrop-blur-[40px] pt-40 px-10 flex flex-col gap-12 lg:hidden"
          >
            {/* Animated Background Text for Menu */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[150px] font-black opacity-[0.03] select-none pointer-events-none italic">
              MENU
            </div>

            <div className="space-y-4 relative z-10">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.section}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    href={link.href}
                    onClick={(e: any) =>
                      handleNavClick(e, link.href, link.section)
                    }
                    className="text-6xl font-black font-heading tracking-tighter hover:text-primary transition-colors flex items-center gap-6"
                  >
                    <span className="text-sm opacity-20 font-mono">
                      0{i + 1}
                    </span>
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="pt-20 border-t-4 border-foreground/5 dark:border-white/5 flex flex-col gap-10 relative z-10">
              <div className="flex gap-6">
                <button
                  onClick={() => setLang("vi")}
                  className={`flex-1 py-6 rounded-[28px] font-black tracking-widest ${
                    lang === "vi" ? "bg-primary text-white" : "glass opacity-50"
                  }`}
                >
                  VIETNAMESE
                </button>
                <button
                  onClick={() => setLang("en")}
                  className={`flex-1 py-6 rounded-[28px] font-black tracking-widest ${
                    lang === "en" ? "bg-primary text-white" : "glass opacity-50"
                  }`}
                >
                  ENGLISH
                </button>
              </div>

              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="w-full py-8 glass rounded-[32px] font-black flex items-center justify-center gap-6 text-xl"
              >
                {theme === "dark" ? <Sun size={32} /> : <Moon size={32} />}
                {theme === "dark" ? "LIGHT MODE" : "DARK MODE"}
              </button>

              <div className="flex justify-center gap-10 opacity-20">
                <Terminal size={24} />
                <Activity size={24} />
                <Command size={24} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
