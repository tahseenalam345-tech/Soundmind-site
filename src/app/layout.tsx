import type { Metadata } from "next";
import { Sora } from "next/font/google";
import "./globals.css";

const sora = Sora({ subsets: ["latin"], weight: ["700", "800"], variable: "--font-display", display: "swap" });

export const metadata: Metadata = {
  title: "SoundMind AI — Music That Understands You",
  description:
    "SoundMind AI is a smart music player with a personalised For You feed, endless online streaming, smart queue and your offline library in one beautiful app.",
  keywords: ["SoundMind AI", "music player", "Bollywood music", "Pakistani music", "offline music", "smart queue"],
  openGraph: {
    title: "SoundMind AI — Music That Understands You",
    description: "A personalised music experience: For You feed, endless search, smart queue, offline library.",
    type: "website",
    images: [{ url: "https://res.cloudinary.com/duo55lhwh/image/upload/v1798357698/soundmind-site-2026/mgca4t7njgq0mhis55do.webp", width: 256, height: 256, alt: "SoundMind AI logo" }],
  },
  twitter: { card: "summary_large_image", title: "SoundMind AI", description: "Music that understands your mood." },
  robots: { index: true, follow: true },
  icons: { icon: "https://res.cloudinary.com/duo55lhwh/image/upload/v1798357698/soundmind-site-2026/mgca4t7njgq0mhis55do.webp", apple: "https://res.cloudinary.com/duo55lhwh/image/upload/v1798357698/soundmind-site-2026/mgca4t7njgq0mhis55do.webp" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={sora.variable}>{children}</body>
    </html>
  );
}
