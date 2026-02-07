import type { Metadata } from "next";
import { Noto_Sans_SC, Space_Grotesk } from "next/font/google";
import "./globals.css";

const notoSansSC = Noto_Sans_SC({
  variable: "--font-noto-sans-sc",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aimee（元宝）｜个人主页",
  description: "资深专家 · 终身成长践行者 · AI 实践者",
  openGraph: {
    title: "Aimee（元宝）｜个人主页",
    description: "用专业能力解决真实商业问题，用 AI 提升个人与团队生产力",
    images: ["/og-cover.svg"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aimee（元宝）｜个人主页",
    description: "用专业能力解决真实商业问题，用 AI 提升个人与团队生产力",
    images: ["/og-cover.svg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className={`${notoSansSC.variable} ${spaceGrotesk.variable}`}>
        {children}
      </body>
    </html>
  );
}
