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
  title: "Aimee（元宝）｜第4期 Vibe Coding 实战训练营成果展示",
  description: "AI 训练营第4期学员 · Vibe Coding 实战者 · 编程小白探索之旅",
  openGraph: {
    title: "Aimee（元宝）｜第4期 Vibe Coding 实战训练营成果展示",
    description: "用 Vibe Coding 打造可落地产品，万里长征始于加下",
    images: ["/og-cover.svg"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aimee（元宝）｜第4期 Vibe Coding 实战训练营成果展示",
    description: "用 Vibe Coding 打造可落地产品，万里长征始于加下",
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
