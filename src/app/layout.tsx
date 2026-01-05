import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import CustomCursor from "@/components/common/CustomCursor";

export const metadata: Metadata = {
  title: "Lokito App | Mạng Xã Hội Hiện Đại Thế Hệ Mới 2026",
  description:
    "Trải nghiệm mạng xã hội đỉnh cao với giao diện Social Spotlight, hiệu ứng Glassmorphism và công nghệ bảo mật Supabase.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <CustomCursor />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
