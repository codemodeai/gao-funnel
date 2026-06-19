import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Free GAO Audit — Code Mode | Find Where Your Business Is Losing Growth",
  description:
    "Get a free AI-powered Growth & Automation Opportunity Audit of your Instagram, Facebook, and website. Specific findings. Delivered in under 60 seconds.",
  keywords: ["GAO Audit", "growth audit", "Instagram audit", "business growth", "Code Mode"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
