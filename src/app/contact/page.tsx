"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import { motion } from "framer-motion";
import {
  Mail,
  MessageCircle,
  MapPin,
  Send,
  Instagram,
  Twitter,
  Github,
} from "lucide-react";

export default function Contact() {
  const [mounted, setMounted] = useState(false);
  const [lang, setLang] = useState<"vi" | "en">("vi");

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  const t = {
    vi: {
      nav: {
        home: "Trang chủ",
        features: "Tính năng",
        ecosystem: "Hệ sinh thái",
        tech: "Công nghệ",
        download: "Tải ngay",
      },
      title: "Liên hệ",
      subtitle: "Chúng tôi luôn sẵn sàng lắng nghe ý tưởng từ bạn.",
      form: {
        name: "Họ và tên",
        email: "Email của bạn",
        message: "Nội dung tin nhắn",
        submit: "Gửi tin nhắn",
      },
      info: {
        title: "Thông tin liên hệ",
        desc: "Kết nối với chúng tôi qua các kênh trực tuyến hoặc ghé thăm văn phòng tại tương lai.",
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
      title: "Get in Touch",
      subtitle: "We're always ready to hear your brilliant ideas.",
      form: {
        name: "Full Name",
        email: "Your Email",
        message: "Your Message",
        submit: "Send Message Now",
      },
      info: {
        title: "Contact Info",
        desc: "Connect with us through online channels or visit our future office.",
      },
    },
  }[lang];

  return (
    <main className="min-h-screen">
      <Navbar lang={lang} setLang={setLang} t={t} />

      <section className="pt-48 pb-32 px-6 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Contact Info */}
          <div className="space-y-12">
            <div className="space-y-6">
              <motion.h1
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-6xl md:text-8xl font-black font-heading tracking-tighter"
              >
                {t.title}
              </motion.h1>
              <p className="text-2xl text-text-muted font-medium leading-relaxed max-w-lg">
                {t.subtitle}
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  <Mail size={28} />
                </div>
                <div>
                  <h4 className="font-black text-xl">Email</h4>
                  <p className="opacity-50 font-bold">hello@lokito.app</p>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  <MessageCircle size={28} />
                </div>
                <div>
                  <h4 className="font-black text-xl">Chat with us</h4>
                  <p className="opacity-50 font-bold">@lokitohq on Telegram</p>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  <MapPin size={28} />
                </div>
                <div>
                  <h4 className="font-black text-xl">Location</h4>
                  <p className="opacity-50 font-bold">
                    District 1, Ho Chi Minh City
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-10 flex gap-4">
              {[Instagram, Twitter, Github].map((Icon, i) => (
                <button
                  key={i}
                  className="w-12 h-12 glass rounded-xl flex items-center justify-center hover:bg-primary hover:text-white transition-all"
                >
                  <Icon size={20} />
                </button>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass p-10 md:p-16 rounded-[48px] space-y-10 border-white/10 shadow-3xl"
          >
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest opacity-40 ml-1">
                  {t.form.name}
                </label>
                <input
                  type="text"
                  className="w-full bg-background/50 border border-white/5 px-6 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest opacity-40 ml-1">
                  {t.form.email}
                </label>
                <input
                  type="email"
                  className="w-full bg-background/50 border border-white/5 px-6 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest opacity-40 ml-1">
                  {t.form.message}
                </label>
                <textarea
                  rows={4}
                  className="w-full bg-background/50 border border-white/5 px-6 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold resize-none"
                ></textarea>
              </div>
            </div>
            <button className="btn-modern-primary w-full py-5 text-lg font-black group">
              {t.form.submit}{" "}
              <Send
                size={20}
                className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
              />
            </button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
