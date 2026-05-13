import type { Metadata } from "next";
import { LanguageToggle } from "@/components/i18n/LanguageToggle";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI 支架式协作探究学习系统",
  description: "Collaborative inquiry learning prototype"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>
        {children}
        <LanguageToggle />
      </body>
    </html>
  );
}
