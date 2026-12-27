import { ArrowRight, Download, FolderOpen, Headphones, Infinity as InfinityIcon, ListMusic, Search, Sparkles } from "lucide-react";
import Image from "next/image";
import MusicBackground from "@/components/MusicBackground";

const FEATURES = [
  {
    icon: Sparkles, badge: "Core Feature", title: "For You, Personalised",
    text: "Your feed learns from every play, skip and search — gently. One song never takes over your home, and no single singer floods your queue.",
    span: "sm:col-span-2 lg:col-span-3", large: true,
    tint: "bg-[linear-gradient(135deg,rgba(109,93,252,0.22),rgba(255,255,255,0.035)_48%,rgba(0,210,255,0.10))]",
    glow: "bg-accent/35", accent: "text-accent-2", badgeCls: "border-accent-2/30 bg-accent/[0.16] text-accent-2",
    border: "border-accent-2/20 hover:border-accent-2/55",
  },
  {
    icon: InfinityIcon, badge: "Core Feature", title: "Endless Streaming",
    text: "For You, Online and Search all scroll forever. Keep going and the music keeps coming, just like the feeds you already love.",
    span: "sm:col-span-2 lg:col-span-3", large: true,
    tint: "bg-[linear-gradient(135deg,rgba(0,210,255,0.14),rgba(255,255,255,0.035)_48%,rgba(167,139,250,0.16))]",
    glow: "bg-cyan-glow/25", accent: "text-cyan-glow", badgeCls: "border-cyan-glow/30 bg-cyan-glow/[0.12] text-cyan-glow",
    border: "border-cyan-glow/20 hover:border-cyan-glow/50",
  },
  {
    icon: ListMusic, badge: "Smart Queue", title: "Smart Queue, Non-Stop",
    text: "Auto-next keeps songs ready ahead, mixes artists and removes duplicate versions of the same song — buds in, music never stops.",
    span: "lg:col-span-2", large: false,
    tint: "bg-[linear-gradient(150deg,rgba(236,72,153,0.16),rgba(255,255,255,0.03)_52%,rgba(109,93,252,0.14))]",
    glow: "bg-pink-500/25", accent: "text-pink-300", badgeCls: "border-pink-300/30 bg-pink-500/[0.13] text-pink-300",
    border: "border-pink-300/20 hover:border-pink-300/50",
  },
  {
    icon: FolderOpen, badge: "Your Library", title: "Offline Library",
    text: "Grant audio access once and your local music is scanned silently in the background. No hang, no rescanning every time you open the app.",
    span: "lg:col-span-2", large: false,
    tint: "bg-[linear-gradient(150deg,rgba(167,139,250,0.18),rgba(255,255,255,0.03)_52%,rgba(0,210,255,0.08))]",
    glow: "bg-accent-2/30", accent: "text-accent-2", badgeCls: "border-accent-2/30 bg-accent/[0.16] text-accent-2",
    border: "border-accent-2/20 hover:border-accent-2/55",
  },
  {
    icon: Search, badge: "Discovery", title: "Search That Flows",
    text: "Recent searches and suggestions appear the moment you tap the search box, and results keep loading as you scroll — songs, artists and albums.",
    span: "lg:col-span-2", large: false,
    tint: "bg-[linear-gradient(150deg,rgba(0,210,255,0.13),rgba(255,255,255,0.03)_52%,rgba(109,93,252,0.15))]",
    glow: "bg-cyan-glow/25", accent: "text-cyan-glow", badgeCls: "border-cyan-glow/30 bg-cyan-glow/[0.12] text-cyan-glow",
    border: "border-cyan-glow/20 hover:border-cyan-glow/50",
  },
  {
    icon: Headphones, badge: "Curated Mixes", title: "50+ Song Radio Mixes",
    text: "Curated Mixes are real radio queues of 50+ related songs, seeded by your taste and category — press play and the mix keeps going.",
    span: "sm:col-span-2 lg:col-span-6", large: true,
    tint: "bg-[linear-gradient(120deg,rgba(109,93,252,0.20),rgba(255,255,255,0.035)_45%,rgba(236,72,153,0.14))]",
    glow: "bg-pink-500/25", accent: "text-pink-300", badgeCls: "border-pink-300/30 bg-pink-500/[0.13] text-pink-300",
    border: "border-pink-300/20 hover:border-pink-300/50",
  },
];

function Logo() {
  return (
    <a href="#" className="flex items-center gap-2.5 text-xl font-extrabold tracking-tight">
      <Image src="https://res.cloudinary.com/duo55lhwh/image/upload/v1798357698/soundmind-site-2026/mgca4t7njgq0mhis55do.webp" alt="SoundMind AI logo" width={44} height={44} className="logo-glow h-11 w-11 rounded-[13px] shadow-[0_8px_28px_rgba(0,140,255,0.5)]" priority />
      <span>Sound<span className="bg-gradient-to-r from-accent-2 to-cyan-glow bg-clip-text text-transparent">Mind</span> AI</span>
    </a>
  );
}

const btn =
  "inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-accent to-[#8B5CF6] px-6 py-3 font-bold text-white shadow-[0_10px_30px_rgba(109,93,252,0.45)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_38px_rgba(109,93,252,0.55)]";
const btnGhost =
  "inline-flex items-center gap-2 rounded-full border border-accent-2/20 bg-white/[0.04] px-6 py-3 font-bold text-mist transition hover:-translate-y-0.5";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <MusicBackground />
      <div className="relative z-10 mx-auto max-w-[1180px] px-5">
        <nav className="flex items-center justify-between py-4">
          <Logo />
          <div className="flex items-center gap-6">
            <a href="#features" className="hidden font-semibold text-muted transition hover:text-mist sm:block">Features</a>
            <a href="#app" className="hidden font-semibold text-muted transition hover:text-mist sm:block">Inside the App</a>
            <a href="#download" className={`${btn} px-5 py-2.5`}>Download</a>
          </div>
        </nav>

        <header className="grid items-center gap-11 py-10 text-center md:py-14 lg:grid-cols-[1.05fr_0.95fr] lg:text-left">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-accent-2/20 bg-accent/[0.14] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-accent-2">
              <i className="h-[7px] w-[7px] rounded-full bg-emerald-400 shadow-[0_0_10px_#34D399]" />
              Now playing · Personalised for you
            </span>
            <h1 className="my-5 text-[clamp(2.5rem,6vw,4.3rem)] font-black leading-[1.05] tracking-tight">
              Music that
              <br />
              <span className="bg-gradient-to-r from-accent-2 to-cyan-glow bg-clip-text text-transparent">understands</span>
              <br />
              your mood.
            </h1>
            <p className="mx-auto max-w-[520px] text-lg text-muted lg:mx-0">
              SoundMind AI learns what you love and builds your feed around it — the latest Bollywood and Pakistani trending mix, endless online streaming, a smart queue that never repeats itself, and your offline library, all in one beautiful player.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3.5 lg:justify-start">
              <a href="#download" className={btn}><Download className="h-5 w-5" /> Download the App</a>
              <a href="#features" className={btnGhost}>Explore Features</a>
            </div>
            <p className="mt-4 text-sm text-muted">Android APK · Free to use · No account needed</p>
            <div className="mt-10 flex flex-wrap justify-center gap-9 lg:justify-start">
              {[
                ["Endless", "Online streaming feed"],
                ["Smart", "Queue & recommendations"],
                ["Offline", "Your own library, built in"],
              ].map(([b, s]) => (
                <div key={b}>
                  <b className="block text-2xl tracking-tight">{b}</b>
                  <span className="text-sm text-muted">{s}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="phone-float relative mx-auto w-[min(320px,82vw)]">
            <div aria-hidden className="absolute -inset-8 rounded-full bg-accent/30 blur-[70px]" />
            <div className="relative overflow-hidden rounded-[42px] border border-white/15 bg-black shadow-[0_40px_90px_rgba(0,0,0,0.65)]">
              <Image src="https://res.cloudinary.com/duo55lhwh/image/upload/v1798357701/soundmind-site-2026/kwrdfgpyi7bgv4t4wvwu.webp" alt="SoundMind AI app — Online tab with trending and curated mixes" width={540} height={1174} className="h-auto w-full" priority />
            </div>
          </div>
        </header>

        <section id="features" className="py-14">
          <p className="text-center text-sm font-extrabold uppercase tracking-[0.12em] text-accent-2">Why SoundMind</p>
          <h2 className="my-3 text-center text-[clamp(1.9rem,4.4vw,2.8rem)] font-black tracking-tight">
            Built around the way
            <br />
            you actually listen
          </h2>
          <p className="mx-auto mb-11 max-w-[620px] text-center text-muted">
            No endless scrolling through music you never asked for. SoundMind starts with what Pakistan listens to, then quietly personalises itself around your taste.
          </p>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {FEATURES.map(({ icon: Icon, badge, title, text, span, large, tint, glow, accent, badgeCls, border }, i) => (
              <article
                key={title}
                className={`group relative flex flex-col overflow-hidden rounded-[30px] border shadow-[0_24px_60px_rgba(0,0,0,0.35)] backdrop-blur transition duration-300 hover:-translate-y-1.5 ${span} ${tint} ${border} ${large ? "p-8 sm:p-10" : "p-7 sm:p-8"}`}
              >
                <div aria-hidden className={`pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full blur-[70px] ${glow}`} />
                <div className="relative flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className={`flex shrink-0 items-center justify-center rounded-2xl bg-white/[0.94] shadow-[0_10px_26px_rgba(0,0,0,0.35)] ${large ? "h-[54px] w-[54px]" : "h-12 w-12"} ${accent}`}>
                      <Icon className={large ? "h-6 w-6" : "h-[22px] w-[22px]"} />
                    </div>
                    {large && (
                      <span className={`rounded-full border px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.08em] ${badgeCls}`}>
                        {badge}
                      </span>
                    )}
                  </div>
                  <span className={`font-black leading-none tracking-tight ${large ? "text-[2rem]" : "text-[1.65rem]"} ${accent}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                {!large && (
                  <span className={`relative mt-6 w-fit rounded-full border px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.08em] ${badgeCls}`}>
                    {badge}
                  </span>
                )}
                <h3 className={`relative font-extrabold tracking-tight ${large ? "mt-9 text-2xl sm:text-[1.7rem]" : "mt-3.5 text-xl"}`}>{title}</h3>
                <p className={`relative mt-3 max-w-[520px] leading-7 text-muted ${large ? "text-base" : "text-[0.95rem] leading-[1.65]"}`}>{text}</p>
                <a href="#app" className={`relative mt-auto inline-flex w-fit items-center gap-2 pt-7 text-sm font-bold ${accent}`}>
                  Explore feature
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="app" className="py-14">
          <p className="text-center text-sm font-extrabold uppercase tracking-[0.12em] text-accent-2">Inside the App</p>
          <h2 className="my-3 text-center text-[clamp(1.9rem,4.4vw,2.8rem)] font-black tracking-tight">
            Dark, calm, and made
            <br />
            for late-night listening
          </h2>
          <p className="mx-auto mb-11 max-w-[620px] text-center text-muted">
            A deep purple interface with a floating mini player, clean list rows and artwork everywhere — premium on every screen size.
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "For You", text: "A personalised home feed that learns your category and taste — one song never floods it.", img: "https://res.cloudinary.com/duo55lhwh/image/upload/v1798357697/soundmind-site-2026/q64tmv5xcs7nmtoqkyb7.webp", alt: "SoundMind AI For You home feed" },
              { title: "Online & Mixes", text: "Trending plus 50+ song radio mixes, tuned to your genres.", img: "https://res.cloudinary.com/duo55lhwh/image/upload/v1798357701/soundmind-site-2026/kwrdfgpyi7bgv4t4wvwu.webp", alt: "SoundMind AI Online tab with curated mixes" },
              { title: "Player", text: "A studio-style player with synced lyrics, sleep timer and smart queue.", img: "https://res.cloudinary.com/duo55lhwh/image/upload/v1798357702/soundmind-site-2026/of9tcbhny8sc90o6fwlf.webp", alt: "SoundMind AI player screen" },
              { title: "Offline", text: "Your own library, scanned silently and ready without internet.", img: "https://res.cloudinary.com/duo55lhwh/image/upload/v1798357699/soundmind-site-2026/dy3txxn33tajmsgc0vf8.webp", alt: "SoundMind AI Offline tab" },
              { title: "Search", text: "Find your sound — online or local, with endless scrolling results.", img: "https://res.cloudinary.com/duo55lhwh/image/upload/v1798357704/soundmind-site-2026/t9zeqd3ti4vup4erntss.webp", alt: "SoundMind AI search screen" },
              { title: "Library", text: "All your songs in one deep-glass collection, shuffle everything.", img: "https://res.cloudinary.com/duo55lhwh/image/upload/v1798357698/soundmind-site-2026/lsex8r7iw0jru1d6uvze.webp", alt: "SoundMind AI library" },
              { title: "Smart Playlists", text: "Recently played, most played, favorites and more — automatic.", img: "https://res.cloudinary.com/duo55lhwh/image/upload/v1798357703/soundmind-site-2026/nv8ldbcqu8tl3lygn5xm.webp", alt: "SoundMind AI smart playlists" },
              { title: "One-Page Setup", text: "Name, theme and genres on a single premium onboarding page.", img: "https://res.cloudinary.com/duo55lhwh/image/upload/v1798357700/soundmind-site-2026/qehljnmaej4ikleka9fd.webp", alt: "SoundMind AI onboarding" },
            ].map((shot) => (
              <article key={shot.title} className="group rounded-[30px] border border-accent-2/15 bg-white/[0.03] p-5 backdrop-blur transition hover:-translate-y-1.5 hover:border-accent-2/45">
                <div className="mx-auto w-[min(230px,70vw)] overflow-hidden rounded-[30px] border border-white/12 bg-black shadow-[0_24px_55px_rgba(0,0,0,0.55)] transition duration-500 group-hover:scale-[1.03]">
                  <Image src={shot.img} alt={shot.alt} width={540} height={1174} className="h-auto w-full" />
                </div>
                <h3 className="mb-1.5 mt-5 text-center text-lg font-bold">{shot.title}</h3>
                <p className="text-center text-sm text-muted">{shot.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="download" className="py-14">
          <div className="relative overflow-hidden rounded-[34px] border border-accent-2/35 bg-gradient-to-br from-accent/[0.22] to-cyan-glow/[0.08] px-6 py-14 text-center">
            <Image src="https://res.cloudinary.com/duo55lhwh/image/upload/v1798357698/soundmind-site-2026/mgca4t7njgq0mhis55do.webp" alt="SoundMind AI logo" width={84} height={84} className="logo-glow mx-auto mb-5 h-[84px] w-[84px] rounded-[24px] shadow-[0_18px_45px_rgba(0,140,255,0.45)]" />
            <h2 className="text-[clamp(1.9rem,4.4vw,2.8rem)] font-black tracking-tight">Get SoundMind AI</h2>
            <p className="mx-auto mb-8 mt-3 max-w-[560px] text-muted">
              Download the Android APK and start listening in under a minute. The download link is being prepared for the first public release — check back here soon.
            </p>
            <span aria-disabled="true" className={`${btn} cursor-default opacity-90`}>
              <Download className="h-5 w-5" /> Download APK — Coming Soon
            </span>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {["Android", "Online + Offline", "Free", "No account needed"].map((m) => (
                <span key={m} className="rounded-full border border-accent-2/15 bg-black/30 px-4 py-2 text-sm text-muted">{m}</span>
              ))}
            </div>
          </div>
        </section>

        <footer className="flex flex-wrap justify-between gap-4 border-t border-white/[0.06] py-9 text-sm text-muted">
          <div><b className="text-mist">SoundMind AI</b> — Music that understands you.</div>
          <div>Built by <b className="text-mist">KoDrift Dev</b></div>
        </footer>
      </div>
    </div>
  );
}
