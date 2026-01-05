"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Lock,
  EyeOff,
  UserCheck,
  Database,
  HardDrive,
} from "lucide-react";

export default function Privacy() {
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
      title: "Quyền riêng tư",
      subtitle:
        "Tại Lokito, bảo mật không phải là một tùy chọn. Đó là DNA của chúng tôi.",
      sections: [
        {
          icon: Lock,
          title: "Mã hóa đa lớp",
          desc: "Tất cả tin nhắn, hình ảnh và dữ liệu cá nhân của bạn đều được mã hóa AES-256 từ đầu cuối. Ngay cả chúng tôi cũng không thể đọc nội dung của bạn.",
        },
        {
          icon: EyeOff,
          title: "Không theo dõi",
          desc: "Chúng tôi không bán dữ liệu của bạn cho quảng cáo. Mô hình kinh doanh của chúng tôi dựa trên giá trị sản phẩm, không phải dữ liệu người dùng.",
        },
        {
          icon: UserCheck,
          title: "Kiểm soát tuyệt đối",
          desc: "Bạn có thể tải xuống toàn bộ dữ liệu hoặc xóa vĩnh viễn tài khoản chỉ trong một thao tác. Dữ liệu sẽ biến mất khỏi máy chủ ngay lập tức.",
        },
        {
          icon: Database,
          title: "Lưu giữ tối thiểu",
          desc: "Chúng tôi chỉ lưu trữ những gì cần thiết để ứng dụng hoạt động. Lịch sử truy cập và dữ liệu ẩn danh sẽ được tự động xóa sau 30 ngày.",
        },
      ],
    },
    en: {
      nav: {
        home: "Home",
        features: "Features",
        ecosystem: "Ecosystem",
        tech: "Technology",
        download: "Get App",
      },
      title: "Privacy First",
      subtitle: "At Lokito, privacy isn't an option. It's our DNA.",
      sections: [
        {
          icon: Lock,
          title: "Multi-layer Encryption",
          desc: "All your messages, images, and personal data are AES-256 end-to-end encrypted. Even we cannot read your content.",
        },
        {
          icon: EyeOff,
          title: "Zero Tracking",
          desc: "We don't sell your data to advertisers. Our business model is based on product value, not user data.",
        },
        {
          icon: UserCheck,
          title: "Absolute Control",
          desc: "You can download all your data or permanently delete your account in one step. Data vanishes from servers immediately.",
        },
        {
          icon: Database,
          title: "Minimal Retention",
          desc: "We only store what's essential for the app to function. Access logs and anonymous data are purged every 30 days.",
        },
      ],
    },
  }[lang];

  return (
    <main className="min-h-screen">
      <Navbar lang={lang} setLang={setLang} t={t} />

      <section className="pt-60 pb-32 px-6 max-w-[1200px] mx-auto text-center space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-24 h-24 mx-auto rounded-[32px] bg-primary/10 flex items-center justify-center text-primary mb-12 shadow-2xl shadow-primary/20"
        >
          <ShieldCheck size={48} />
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-6xl md:text-8xl font-black font-heading tracking-tighter"
        >
          {t.title}
        </motion.h1>
        <p className="text-2xl text-text-muted max-w-2xl mx-auto font-medium leading-relaxed italic border-l-4 border-primary pl-10 text-left">
          "{t.subtitle}"
        </p>
      </section>

      <section className="pb-40 px-6 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {t.sections.map((section, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-12 space-y-8 group border-white/5"
            >
              <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-primary border border-white/5 group-hover:bg-primary group-hover:text-white transition-all">
                <section.icon size={28} />
              </div>
              <div className="space-y-4">
                <h3 className="text-3xl font-black font-heading tracking-tight">
                  {section.title}
                </h3>
                <p className="text-xl text-text-muted font-medium opacity-70 leading-relaxed">
                  {section.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Note */}
        <div className="mt-32 p-12 glass rounded-[60px] flex flex-col md:flex-row items-center gap-12 border-primary/20 bg-primary/5">
          <div className="w-24 h-24 shrink-0 rounded-full bg-primary flex items-center justify-center text-white">
            <HardDrive size={40} />
          </div>
          <div className="space-y-4 text-center md:text-left">
            <h4 className="text-2xl font-black">Our Infrastructure</h4>
            <p className="text-lg text-text-muted font-medium italic">
              "Lokito servers are distributed globally, ensuring that no single
              entity has total physical access to all encrypted data nodes."
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
