import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SoundMind AI — Music That Understands You",
  description:
    "SoundMind AI is a smart music player with a personalised For You feed, endless online streaming, smart queue and your offline library in one beautiful app.",
  keywords: ["SoundMind AI", "music player", "Bollywood music", "Pakistani music", "offline music", "smart queue"],
  openGraph: {
    title: "SoundMind AI — Music That Understands You",
    description: "A personalised music experience: For You feed, endless search, smart queue, offline library.",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: "SoundMind AI", description: "Music that understands your mood." },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
