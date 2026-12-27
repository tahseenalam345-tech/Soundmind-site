import { Download, FolderOpen, Headphones, Infinity as InfinityIcon, ListMusic, Search, Sparkles } from "lucide-react";
import Image from "next/image";
import MusicBackground from "@/components/MusicBackground";

const FEATURES = [
  { icon: Sparkles, title: "For You, Personalised", text: "Your feed learns from every play, skip and search — gently. One song never takes over your home, and no single singer floods your queue." },
  { icon: InfinityIcon, title: "Endless Streaming", text: "For You, Online and Search all scroll forever. Keep going and the music keeps coming, just like the feeds you already love." },
  { icon: ListMusic, title: "Smart Queue, Non-Stop", text: "Auto-next keeps songs ready ahead, mixes artists and removes duplicate versions of the same song — buds in, music never stops." },
  { icon: FolderOpen, title: "Offline Library", text: "Grant audio access once and your local music is scanned silently in the background. No hang, no rescanning every time you open the app." },
  { icon: Search, title: "Search That Flows", text: "Recent searches and suggestions appear the moment you tap the search box, and results keep loading as you scroll — songs, artists and albums." },
  { icon: Headphones, title: "50+ Song Radio Mixes", text: "Curated Mixes are real radio queues of 50+ related songs, seeded by your taste and category — press play and the mix keeps going." },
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
            <div className="absolute -left-4 bottom-16 flex items-center gap-2.5 rounded-2xl border border-white/10 bg-[#14102B]/90 py-2 pl-2 pr-4 shadow-xl backdrop-blur">
              <Image src="https://res.cloudinary.com/duo55lhwh/image/upload/v1798357698/soundmind-site-2026/mgca4t7njgq0mhis55do.webp" alt="" width={36} height={36} className="h-9 w-9 rounded-[10px]" />
              <span className="text-left text-xs leading-tight"><b className="block text-sm">Now Playing</b>Studio Sessions</span>
              <span className="ml-1 flex items-end gap-[3px]" aria-hidden>{[10,18,13,7].map((h,i)=>(<i key={i} className="eq-bar block w-[3px] rounded bg-cyan-glow" style={{height:h,animationDelay:`${i*0.15}s`}} />))}</span>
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
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(({ icon: Icon, title, text }) => (
              <article key={title} className="rounded-3xl border border-accent-2/15 bg-gradient-to-b from-white/[0.045] to-white/[0.015] p-7 transition hover:-translate-y-1 hover:border-accent-2/45">
                <div className="mb-4 flex h-[52px] w-[52px] items-center justify-center rounded-2xl border border-accent-2/15 bg-accent/[0.16] text-accent-2">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-lg font-bold">{title}</h3>
                <p className="text-[0.95rem] text-muted">{text}</p>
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
