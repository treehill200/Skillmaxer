import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { SkillMaxerProvider } from "@/hooks/use-skillmaxer";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "SkillMaxer — Master the skills that shape your life",
    template: "%s | SkillMaxer",
  },
  description:
    "Track 100 essential skills, complete real-world challenges, and build a clear picture of who you are becoming.",
};

export const viewport: Viewport = {
  themeColor: "#16181f",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <SkillMaxerProvider>
          {children}
          <Toaster />
        </SkillMaxerProvider>
      </body>
    </html>
  );
}
