import type { Metadata } from "next";
import { LanguageToggle } from "@/components/i18n/LanguageToggle";
import "./globals.css";

export const metadata: Metadata = {
  title: "brevity",
  description: "Collaborative inquiry learning platform"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        <LanguageToggle />
      </body>
    </html>
  );
}
