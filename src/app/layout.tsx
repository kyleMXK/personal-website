import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "马旭坤 | 个人网站",
    template: "%s | 马旭坤",
  },
  description: "马旭坤的个人网站，展示动画背景、AI 创作学习路径与持续更新的个人表达。",
  openGraph: {
    title: "马旭坤 | 个人网站",
    description: "展示动画背景、AI 创作学习路径与持续更新的个人表达。",
    type: "website",
    locale: "zh_CN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
