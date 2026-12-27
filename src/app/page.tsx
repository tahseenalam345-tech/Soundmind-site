import { ArrowRight, Download, FolderOpen, Headphones, Infinity as InfinityIcon, ListMusic, Search, Sparkles } from "lucide-react";
import Image from "next/image";
import MusicBackground from "@/components/MusicBackground";

const FEATURES = [
  {
    icon: Sparkles, title: "For You, Personalised",
    text: "Your feed learns from every play, skip and search — gently. One song never takes over your home, and no single singer floods your queue.",
    span: "sm:col-span-2 lg:col-span-3", large: true,
    tint: "bg-[linear-gradient(135deg,rgba(109,93,252,0.22),rgba(255,255,255,0.035)_48%,rgba(0,210,255,0.10))]",
    glow: "bg-accent/35", accent: "text-accent-2",
    border: "border-accent-2/20 hover:border-accent-2/55",
  },
  {
    icon: InfinityIcon, title: "Endless Streaming",
    text: "For You, Online and Search all scroll forever. Keep going and the music keeps coming, just like the feeds you already love.",
    span: "sm:col-span-2 lg:col-span-3", large: true,
    tint: "bg-[linear-gradient(135deg,rgba(0,210,255,0.14),rgba(255,255,255,0.035)_48%,rgba(167,139,250,0.16))]",
    glow: "bg-cyan-glow/25", accent: "text-cyan-glow",
    border: "border-cyan-glow/20 hover:border-cyan-glow/50",
  },
  {
    icon: ListMusic, title: "Smart Queue, Non-Stop",
    text: "Auto-next keeps songs ready ahead, mixes artists and removes duplicate versions of the same song — buds in, music never stops.",
    span: "lg:col-span-2", large: false,
    tint: "bg-[linear-gradient(150deg,rgba(236,72,153,0.16),rgba(255,255,255,0.03)_52%,rgba(109,93,252,0.14))]",
    glow: "bg-pink-500/25", accent: "text-pink-300",
    border: "border-pink-300/20 hover:border-pink-300/50",
  },
  {
    icon: FolderOpen, title: "Offline Library",
    text: "Grant audio access once and your local music is scanned silently in the background. No hang, no rescanning every time you open the app.",
    span: "lg:col-span-2", large: false,
    tint: "bg-[linear-gradient(150deg,rgba(167,139,250,0.18),rgba(255,255,255,0.03)_52%,rgba(0,210,255,0.08))]",
    glow: "bg-accent-2/30", accent: "text-accent-2",
    border: "border-accent-2/20 hover:border-accent-2/55",
  },
  {
    icon: Search, title: "Search That Flows",
    text: "Recent searches and suggestions appear the moment you tap the search box, and results keep loading as you scroll — songs, artists and albums.",
    span: "lg:col-span-2", large: false,
    tint: "bg-[linear-gradient(150deg,rgba(0,210,255,0.13),rgba(255,255,255,0.03)_52%,rgba(109,93,252,0.15))]",
    glow: "bg-cyan-glow/25", accent: "text-cyan-glow",
    border: "border-cyan-glow/20 hover:border-cyan-glow/50",
  },
  {
    icon: Headphones, title: "50+ Song Radio Mixes",
    text: "Curated Mixes are real radio queues of 50+ related songs, seeded by your taste and category — press play and the mix keeps going.",
    span: "sm:col-span-2 lg:col-span-6", large: true,
    tint: "bg-[linear-gradient(120deg,rgba(109,93,252,0.20),rgba(255,255,255,0.035)_45%,rgba(236,72,153,0.14))]",
    glow: "bg-pink-500/25", accent: "text-pink-300",
    border: "border-pink-300/20 hover:border-pink-300/50",
  },
];

function Logo() {
  return (
    <a href="#" className="flex items-center gap-2 text-lg sm:gap-2.5 sm:text-xl font-extrabold tracking-tight">
      <Image src="https://res.cloudinary.com/duo55lhwh/image/upload/v1798357698/soundmind-site-2026/mgca4t7njgq0mhis55do.webp" alt="SoundMind AI logo" width={44} height={44} className="logo-glow h-9 w-9 rounded-[11px] sm:h-11 sm:w-11 sm:rounded-[13px] shadow-[0_8px_28px_rgba(0,140,255,0.5)]" priority />
      <span>Sound<span className="bg-gradient-to-r from-accent-2 to-cyan-glow bg-clip-text text-transparent">Mind</span> AI</span>
    </a>
  );
}

const btn =
  "inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-accent to-[#8B5CF6] px-4 py-2.5 text-sm font-bold sm:px-6 sm:py-3 sm:text-base text-white shadow-[0_10px_30px_rgba(109,93,252,0.45)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_38px_rgba(109,93,252,0.55)]";
const btnGhost =
  "inline-flex items-center gap-2 rounded-full border border-accent-2/20 bg-white/[0.04] px-4 py-2.5 text-sm font-bold sm:px-6 sm:py-3 sm:text-base text-mist transition hover:-translate-y-0.5";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <MusicBackground />
      <div className="relative z-10 mx-auto max-w-[1180px] px-4 sm:px-5">
        <nav className="flex items-center justify-between py-3 sm:py-4">
          <Logo />
          <div className="flex items-center gap-6">
            <a href="#features" className="hidden font-semibold text-muted transition hover:text-mist sm:block">Features</a>
            <a href="#app" className="hidden font-semibold text-muted transition hover:text-mist sm:block">Inside the App</a>
            <a href="#download" className={`${btn} px-5 py-2.5`}>Download</a>
          </div>
        </nav>

        <header className="grid items-center gap-6 py-6 text-center sm:gap-11 sm:py-10 md:py-14 lg:grid-cols-[1.05fr_0.95fr] lg:text-left">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-accent-2/20 bg-accent/[0.14] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-accent-2">
              <i className="h-[7px] w-[7px] rounded-full bg-emerald-400 shadow-[0_0_10px_#34D399]" />
              Now playing · Personalised for you
            </span>
            <h1 className="my-3 text-[clamp(2.15rem,10vw,4.3rem)] sm:my-5 font-black leading-[1.05] tracking-tight">
              Music that
              <br />
              <span className="bg-gradient-to-r from-accent-2 to-cyan-glow bg-clip-text text-transparent">understands</span>
              <br />
              your mood.
            </h1>
            <p className="mx-auto max-w-[520px] text-[0.95rem] leading-6 sm:text-lg sm:leading-normal text-muted lg:mx-0">
              SoundMind AI learns what you love and builds your feed around it — the latest Bollywood and Pakistani trending mix, endless online streaming, a smart queue that never repeats itself, and your offline library, all in one beautiful player.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2.5 sm:mt-8 sm:gap-3.5 lg:justify-start">
              <a href="#download" className={btn}><Download className="h-5 w-5" /> Download the App</a>
              <a href="#features" className={btnGhost}>Explore Features</a>
            </div>
            <p className="mt-4 text-sm text-muted">Android APK · Free to use · No account needed</p>
            <div className="mt-6 flex flex-wrap justify-center gap-5 sm:mt-10 sm:gap-9 lg:justify-start">
              {[
                ["Endless", "Online streaming feed"],
                ["Smart", "Queue & recommendations"],
                ["Offline", "Your own library, built in"],
              ].map(([b, s]) => (
                <div key={b}>
                  <b className="block text-xl sm:text-2xl tracking-tight">{b}</b>
                  <span className="text-sm text-muted">{s}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="phone-float relative mx-auto w-[min(235px,66vw)] sm:w-[min(320px,82vw)]">
            <div aria-hidden className="absolute -inset-8 rounded-full bg-accent/30 blur-[70px]" />
            <div className="relative overflow-hidden rounded-[30px] sm:rounded-[42px] border border-white/15 bg-black shadow-[0_40px_90px_rgba(0,0,0,0.65)]">
              <Image src="https://res.cloudinary.com/duo55lhwh/image/upload/v1798357701/soundmind-site-2026/kwrdfgpyi7bgv4t4wvwu.webp" alt="SoundMind AI app — Online tab with trending and curated mixes" width={540} height={1174} className="h-auto w-full" priority />
            </div>
          </div>
        </header>

        <section id="details" className="py-4 sm:py-8">
          <div className="rounded-[22px] border border-white/10 bg-white/[0.04] p-4 backdrop-blur sm:rounded-[28px] sm:p-8">
            <p className="text-sm font-extrabold uppercase tracking-[0.12em] text-accent-2">App Details</p>
            <h2 className="mt-1.5 text-xl font-black sm:mt-2 sm:text-2xl tracking-tight sm:text-3xl">SoundMind AI at a glance</h2>
            <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3.5 sm:mt-6 sm:gap-x-8 sm:gap-y-5 lg:grid-cols-4">
              {[
                ["Version", "1.0.0"],
                ["Platform", "Android"],
                ["Compatibility", "Android 7.0 and above"],
                ["App Size", "Under 45 MB"],
                ["Price", "Free to use"],
                ["Account", "No account needed"],
                ["Internet", "Online streaming + offline library"],
                ["Developer", "KoDrift Dev"],
              ].map(([k, v]) => (
                <div key={k} className="border-t border-white/10 pt-2 sm:pt-3">
                  <span className="block text-xs font-bold uppercase tracking-wider text-muted">{k}</span>
                  <b className="mt-1 block text-[0.95rem]">{v}</b>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="features" className="py-8 sm:py-14">
          <p className="text-center text-sm font-extrabold uppercase tracking-[0.12em] text-accent-2">Why SoundMind</p>
          <h2 className="my-2 text-center text-[clamp(1.55rem,7vw,2.8rem)] sm:my-3 font-black tracking-tight">
            Built around the way
            <br />
            you actually listen
          </h2>
          <p className="mx-auto mb-6 max-w-[620px] text-center text-sm leading-6 text-muted sm:mb-11 sm:text-base">
            No endless scrolling through music you never asked for. SoundMind starts with what Pakistan listens to, then quietly personalises itself around your taste.
          </p>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-6">
            {FEATURES.map(({ icon: Icon, title, text, span, large, tint, glow, accent, border }, i) => (
              <article
                key={title}
                className={`group relative flex flex-col overflow-hidden rounded-[18px] border shadow-[0_24px_60px sm:rounded-[24px]_rgba(0,0,0,0.35)] backdrop-blur transition duration-300 hover:-translate-y-1.5 ${span} ${tint} ${border} ${large ? "p-3.5 sm:p-7" : "p-3.5 sm:p-6"}`}
              >
                <div aria-hidden className={`pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full blur-[70px] ${glow}`} />
                <div className="relative flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className={`flex shrink-0 items-center justify-center rounded-xl bg-white/[0.94] sm:rounded-2xl shadow-[0_10px_26px_rgba(0,0,0,0.35)] ${large ? "h-8 w-8 sm:h-11 sm:w-11" : "h-8 w-8 sm:h-10 sm:w-10"} ${accent}`}>
                      <Icon className={large ? "h-5 w-5" : "h-[18px] w-[18px]"} />
                    </div>
                  </div>
                  <span className={`font-black leading-none tracking-tight ${large ? "text-lg sm:text-[1.5rem]" : "text-base sm:text-[1.3rem]"} ${accent}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className={`relative font-extrabold tracking-tight ${large ? "mt-3 text-[0.95rem] leading-5 sm:mt-6 sm:text-2xl" : "mt-3 text-[0.95rem] leading-5 sm:mt-5 sm:text-lg"}`}>{title}</h3>
                <p className={`relative mt-1.5 max-w-[520px] text-muted sm:mt-3 ${large ? "text-xs leading-5 sm:text-[0.95rem] sm:leading-6" : "text-xs leading-5 sm:text-sm sm:leading-6"}`}>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="app" className="py-8 sm:py-14">
          <p className="text-center text-sm font-extrabold uppercase tracking-[0.12em] text-accent-2">Inside the App</p>
          <h2 className="my-2 text-center text-[clamp(1.55rem,7vw,2.8rem)] sm:my-3 font-black tracking-tight">
            Dark, calm, and made
            <br />
            for late-night listening
          </h2>
          <p className="mx-auto mb-6 max-w-[620px] text-center text-sm leading-6 text-muted sm:mb-11 sm:text-base">
            A deep purple interface with a floating mini player, clean list rows and artwork everywhere — premium on every screen size.
          </p>
          <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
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
              <article key={shot.title} className="group rounded-[18px] border border-accent-2/15 bg-white/[0.03] p-3 sm:rounded-[24px] sm:p-5 backdrop-blur transition hover:-translate-y-1.5 hover:border-accent-2/45">
                <div className="mx-auto w-full max-w-[230px] overflow-hidden rounded-[16px] sm:rounded-[24px] border border-white/12 bg-black shadow-[0_24px_55px_rgba(0,0,0,0.55)] transition duration-500 group-hover:scale-[1.03]">
                  <Image src={shot.img} alt={shot.alt} width={540} height={1174} className="h-auto w-full" />
                </div>
                <h3 className="mb-1 mt-3 text-center text-[0.95rem] sm:mb-1.5 sm:mt-5 sm:text-lg font-bold">{shot.title}</h3>
                <p className="text-center text-xs leading-5 text-muted sm:text-sm">{shot.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="download" className="py-8 sm:py-14">
          <div className="relative overflow-hidden rounded-[24px] border border-accent-2/35 bg-gradient-to-br from-accent/[0.22] to-cyan-glow/[0.08] px-4 py-8 sm:rounded-[34px] sm:px-6 sm:py-14 text-center">
            <Image src="https://res.cloudinary.com/duo55lhwh/image/upload/v1798357698/soundmind-site-2026/mgca4t7njgq0mhis55do.webp" alt="SoundMind AI logo" width={84} height={84} className="logo-glow mx-auto mb-4 h-16 w-16 rounded-[18px] sm:mb-5 sm:h-[84px] sm:w-[84px] sm:rounded-[24px] shadow-[0_18px_45px_rgba(0,140,255,0.45)]" />
            <h2 className="text-[clamp(1.9rem,4.4vw,2.8rem)] font-black tracking-tight">Get SoundMind AI</h2>
            <p className="mx-auto mb-6 mt-2 max-w-[560px] text-sm leading-6 text-muted sm:mb-8 sm:mt-3 sm:text-base">
              Download the Android APK and start listening in under a minute. The download link is being prepared for the first public release — check back here soon.
            </p>
            <span aria-disabled="true" className={`${btn} cursor-default opacity-90`}>
              <Download className="h-5 w-5" /> Download APK — Coming Soon
            </span>
            <div className="mt-5 flex flex-wrap justify-center gap-2 sm:mt-6 sm:gap-3">
              {["Android", "Online + Offline", "Free", "No account needed"].map((m) => (
                <span key={m} className="rounded-full border border-accent-2/15 bg-black/30 px-3 py-1.5 text-xs text-muted sm:px-4 sm:py-2 sm:text-sm">{m}</span>
              ))}
            </div>
          </div>
        </section>

        <footer className="flex flex-wrap justify-between gap-4 border-t border-white/[0.06] py-6 sm:py-9 text-sm text-muted">
          <div><b className="text-mist">SoundMind AI</b> — Music that understands you.</div>
          <div>Built by <b className="text-mist">KoDrift Dev</b></div>
        </footer>
      </div>
    </div>
  );
}
