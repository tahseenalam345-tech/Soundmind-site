import { ArrowRight, Download, FolderOpen, Headphones, Infinity as InfinityIcon, ListMusic, Search, Sparkles } from "lucide-react";
import Image from "next/image";
import MusicBackground from "@/components/MusicBackground";
import ScreenshotGallery from "@/components/ScreenshotGallery";

const FEATURES = [
  {
    icon: Sparkles, title: "For You, Personalised",
    text: "Feed learns your taste — one song never takes over.",
    span: "sm:col-span-2 lg:col-span-3", large: true,
    tint: "bg-[linear-gradient(135deg,rgba(109,93,252,0.22),rgba(255,255,255,0.035)_48%,rgba(0,210,255,0.10))]",
    glow: "bg-accent/35", accent: "text-accent-2",
    border: "border-accent-2/20 hover:border-accent-2/55",
  },
  {
    icon: InfinityIcon, title: "Endless Streaming",
    text: "For You, Online and Search scroll forever.",
    span: "sm:col-span-2 lg:col-span-3", large: true,
    tint: "bg-[linear-gradient(135deg,rgba(0,210,255,0.14),rgba(255,255,255,0.035)_48%,rgba(167,139,250,0.16))]",
    glow: "bg-cyan-glow/25", accent: "text-cyan-glow",
    border: "border-cyan-glow/20 hover:border-cyan-glow/50",
  },
  {
    icon: ListMusic, title: "Smart Queue, Non-Stop",
    text: "Auto-next ready ahead, artists mixed, no repeats.",
    span: "lg:col-span-2", large: false,
    tint: "bg-[linear-gradient(150deg,rgba(236,72,153,0.16),rgba(255,255,255,0.03)_52%,rgba(109,93,252,0.14))]",
    glow: "bg-pink-500/25", accent: "text-pink-300",
    border: "border-pink-300/20 hover:border-pink-300/50",
  },
  {
    icon: FolderOpen, title: "Offline Library",
    text: "Local music scanned silently. No hang, no rescans.",
    span: "lg:col-span-2", large: false,
    tint: "bg-[linear-gradient(150deg,rgba(167,139,250,0.18),rgba(255,255,255,0.03)_52%,rgba(0,210,255,0.08))]",
    glow: "bg-accent-2/30", accent: "text-accent-2",
    border: "border-accent-2/20 hover:border-accent-2/55",
  },
  {
    icon: Search, title: "Search That Flows",
    text: "Recent searches on tap, results load as you scroll.",
    span: "lg:col-span-2", large: false,
    tint: "bg-[linear-gradient(150deg,rgba(0,210,255,0.13),rgba(255,255,255,0.03)_52%,rgba(109,93,252,0.15))]",
    glow: "bg-cyan-glow/25", accent: "text-cyan-glow",
    border: "border-cyan-glow/20 hover:border-cyan-glow/50",
  },
  {
    icon: Headphones, title: "50+ Song Radio Mixes",
    text: "Real radio queues of 50+ songs from your taste.",
    span: "sm:col-span-2 lg:col-span-6", large: true,
    tint: "bg-[linear-gradient(120deg,rgba(109,93,252,0.20),rgba(255,255,255,0.035)_45%,rgba(236,72,153,0.14))]",
    glow: "bg-pink-500/25", accent: "text-pink-300",
    border: "border-pink-300/20 hover:border-pink-300/50",
  },
];

function Logo() {
  return (
    <a href="#" className="brand-font flex items-center gap-2.5 text-[1.45rem] leading-none sm:gap-3 sm:text-[1.85rem] font-extrabold tracking-[-0.03em]">
      <Image src="https://res.cloudinary.com/duo55lhwh/image/upload/v1798357698/soundmind-site-2026/mgca4t7njgq0mhis55do.webp" alt="SoundMind AI logo" width={52} height={52} className="logo-glow h-11 w-11 rounded-[13px] sm:h-[52px] sm:w-[52px] sm:rounded-[15px] shadow-[0_8px_28px_rgba(0,140,255,0.5)]" priority />
      <span>Sound<span className="bg-gradient-to-r from-accent-2 via-[#C084FC] to-cyan-glow bg-clip-text text-transparent">Mind</span> <span className="bg-gradient-to-br from-accent to-[#8B5CF6] bg-clip-text text-transparent">AI</span></span>
    </a>
  );
}

const APK_URL =
  "https://drive.google.com/file/d/1bnLkv8hR-rmW8wHjEhy8LDU9Z792JqSN/view?usp=drive_link";
const WHATSAPP_URL =
  "https://wa.me/923261688628?text=Assalamualaikum%2C%20I%20have%20an%20issue%20with%20SoundMind%20AI%3A";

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

        <header className="grid grid-cols-[1.15fr_0.85fr] items-center gap-3 py-5 text-left sm:gap-11 sm:py-10 md:py-14 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-accent-2/20 bg-accent/[0.14] px-2.5 py-1 text-[0.58rem] sm:px-4 sm:py-1.5 sm:text-xs font-bold uppercase tracking-wider text-accent-2">
              <i className="h-[7px] w-[7px] rounded-full bg-emerald-400 shadow-[0_0_10px_#34D399]" />
              Now playing · Personalised for you
            </span>
            <h1 className="my-2.5 text-[clamp(1.55rem,7.2vw,4.3rem)] sm:my-5 font-black leading-[1.08] tracking-tight">Music that <span className="bg-gradient-to-r from-accent-2 to-cyan-glow bg-clip-text text-transparent">understands</span> your mood.</h1>
            <p className="max-w-[520px] text-[0.82rem] leading-5 sm:text-lg sm:leading-normal text-muted">
              SoundMind AI learns what you love and builds your feed around it — the latest Bollywood and Pakistani trending mix, endless online streaming, a smart queue that never repeats itself, and your offline library, all in one beautiful player.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-3.5">
              <span className="glow-wrap">
                <a href="#download" className="brand-font inline-flex items-center gap-2.5 rounded-full bg-gradient-to-br from-accent via-[#7C3AED] to-[#8B5CF6] px-7 py-4 text-base font-extrabold text-white sm:px-10 sm:py-[1.15rem] sm:text-xl">
                  <Download className="h-6 w-6 sm:h-7 sm:w-7" /> Download the App
                </a>
              </span>
              <a href="#features" className={btnGhost}>Explore Features</a>
            </div>
            <p className="mt-4 text-sm text-muted">Android APK · Free to use · No account needed</p>
          </div>
          <div className="phone-float relative ml-auto w-full max-w-[165px] sm:mx-auto sm:w-[min(320px,82vw)] sm:max-w-none">
            <div aria-hidden className="absolute -inset-8 rounded-full bg-accent/30 blur-[70px]" />
            <div className="relative overflow-hidden rounded-[30px] sm:rounded-[42px] border border-white/15 bg-black shadow-[0_40px_90px_rgba(0,0,0,0.65)]">
              <Image src="https://res.cloudinary.com/duo55lhwh/image/upload/v1798357701/soundmind-site-2026/kwrdfgpyi7bgv4t4wvwu.webp" alt="SoundMind AI app — Online tab with trending and curated mixes" width={540} height={1174} className="h-auto w-full" priority />
            </div>
          </div>
        </header>

        <section id="details" className="py-4 sm:py-8">
          <div className="rounded-[22px] border border-accent-2/20 bg-[linear-gradient(135deg,rgba(124,58,237,0.22),rgba(14,10,36,0.72)_55%,rgba(34,211,238,0.14))] p-4 shadow-[0_24px_60px_rgba(0,0,0,0.35)] sm:rounded-[28px] sm:p-8">
            <p className="text-sm font-extrabold uppercase tracking-[0.12em] text-accent-2">App Details</p>
            <h2 className="mt-1.5 text-xl font-black sm:mt-2 sm:text-2xl tracking-tight sm:text-3xl">SoundMind AI at a glance</h2>
            <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3.5 sm:mt-6 sm:gap-x-8 sm:gap-y-5 lg:grid-cols-4">
              {[
                ["Version", "1.0.0"],
                ["Platform", "Android"],
                ["Compatibility", "Android 7.0 and above"],
                ["App Size", "29 MB"],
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

        <section id="features" className="pb-6 pt-2 sm:pb-10 sm:pt-4">
          <h2 className="mb-4 text-center text-[clamp(2.1rem,9vw,3.6rem)] font-black italic leading-none tracking-tighter sm:mb-7">
            Why <span className="bg-gradient-to-r from-accent-2 via-[#C084FC] to-cyan-glow bg-clip-text text-transparent">SoundMind</span>
          </h2>
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5 lg:grid-cols-6">
            {FEATURES.map(({ icon: Icon, title, text, span, large, tint, glow, accent, border }, i) => (
              <article
                key={title}
                className={`group relative flex flex-col overflow-hidden rounded-[16px] border shadow-[0_18px_45px_rgba(0,0,0,0.35)] sm:rounded-[20px] backdrop-blur transition duration-300 hover:-translate-y-1.5 ${span} ${tint} ${border} ${large ? "p-3 sm:p-5" : "p-3 sm:p-4"}`}
              >
                <div aria-hidden className={`pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full blur-[70px] ${glow}`} />
                <div className="relative flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className={`flex shrink-0 items-center justify-center rounded-xl bg-white/[0.94] sm:rounded-2xl shadow-[0_10px_26px_rgba(0,0,0,0.35)] ${large ? "h-7 w-7 sm:h-10 sm:w-10" : "h-7 w-7 sm:h-9 sm:w-9"} ${accent}`}>
                      <Icon className={large ? "h-4 w-4 sm:h-5 sm:w-5" : "h-4 w-4 sm:h-[18px] sm:w-[18px]"} />
                    </div>
                  </div>
                  <span className={`font-black leading-none tracking-tight ${large ? "text-base sm:text-[1.3rem]" : "text-sm sm:text-[1.15rem]"} ${accent}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className={`relative font-extrabold tracking-tight ${large ? "mt-2.5 text-sm leading-5 sm:mt-4 sm:text-xl" : "mt-2.5 text-sm leading-5 sm:mt-4 sm:text-base"}`}>{title}</h3>
                <p className={`relative mt-1 max-w-[520px] text-muted sm:mt-2 ${large ? "text-[0.72rem] leading-4 sm:text-sm sm:leading-5" : "text-[0.72rem] leading-4 sm:text-[0.82rem] sm:leading-5"}`}>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="app" className="pb-6 pt-2 sm:pb-10 sm:pt-4">
          <h2 className="mb-4 text-center text-[clamp(2.1rem,9vw,3.6rem)] font-black italic leading-none tracking-tighter sm:mb-7">
            Inside <span className="bg-gradient-to-r from-accent-2 via-[#C084FC] to-cyan-glow bg-clip-text text-transparent">the App</span>
          </h2>
          <ScreenshotGallery
            shots={[
              { img: "https://res.cloudinary.com/duo55lhwh/image/upload/v1798357697/soundmind-site-2026/q64tmv5xcs7nmtoqkyb7.webp", alt: "SoundMind AI For You home feed" },
              { img: "https://res.cloudinary.com/duo55lhwh/image/upload/v1798357701/soundmind-site-2026/kwrdfgpyi7bgv4t4wvwu.webp", alt: "SoundMind AI Online tab with curated mixes" },
              { img: "https://res.cloudinary.com/duo55lhwh/image/upload/v1798357702/soundmind-site-2026/of9tcbhny8sc90o6fwlf.webp", alt: "SoundMind AI player screen" },
              { img: "https://res.cloudinary.com/duo55lhwh/image/upload/v1798357699/soundmind-site-2026/dy3txxn33tajmsgc0vf8.webp", alt: "SoundMind AI Offline tab" },
              { img: "https://res.cloudinary.com/duo55lhwh/image/upload/v1798357704/soundmind-site-2026/t9zeqd3ti4vup4erntss.webp", alt: "SoundMind AI search screen" },
              { img: "https://res.cloudinary.com/duo55lhwh/image/upload/v1798357698/soundmind-site-2026/lsex8r7iw0jru1d6uvze.webp", alt: "SoundMind AI library" },
              { img: "https://res.cloudinary.com/duo55lhwh/image/upload/v1798357703/soundmind-site-2026/nv8ldbcqu8tl3lygn5xm.webp", alt: "SoundMind AI smart playlists" },
              { img: "https://res.cloudinary.com/duo55lhwh/image/upload/v1798357700/soundmind-site-2026/qehljnmaej4ikleka9fd.webp", alt: "SoundMind AI onboarding" },
            ]}
          />
        </section>

        <section id="download" className="py-5 sm:py-8">
          <div className="relative overflow-hidden mx-auto max-w-[760px] rounded-[22px] border border-accent-2/35 bg-gradient-to-br from-accent/[0.22] to-cyan-glow/[0.08] px-4 py-6 sm:rounded-[28px] sm:px-6 sm:py-9 text-center">
            <Image src="https://res.cloudinary.com/duo55lhwh/image/upload/v1798357698/soundmind-site-2026/mgca4t7njgq0mhis55do.webp" alt="SoundMind AI logo" width={84} height={84} className="logo-glow mx-auto mb-3 h-12 w-12 rounded-[14px] sm:mb-4 sm:h-16 sm:w-16 sm:rounded-[18px] shadow-[0_18px_45px_rgba(0,140,255,0.45)]" />
            <h2 className="text-[clamp(1.6rem,4vw,2.2rem)] font-black tracking-tight">Get SoundMind AI</h2>
            <p className="mx-auto mb-5 mt-1.5 max-w-[520px] text-sm leading-6 text-muted sm:mb-6 sm:text-[0.95rem]">
              Download the Android APK and start listening in under a minute — free, no account needed.
            </p>
            <span className="glow-wrap">
              <a href={APK_URL} target="_blank" rel="noopener noreferrer" className="brand-font inline-flex items-center gap-3 rounded-full bg-gradient-to-br from-accent via-[#7C3AED] to-[#8B5CF6] px-9 py-5 text-lg font-extrabold text-white transition hover:-translate-y-0.5 sm:px-14 sm:py-6 sm:text-2xl">
                <Download className="h-7 w-7 sm:h-8 sm:w-8" /> Download APK
              </a>
            </span>
            <div className="mt-4 flex flex-wrap justify-center gap-2 sm:mt-5 sm:gap-3">
              {["Android", "Online + Offline", "Free", "No account needed"].map((m) => (
                <span key={m} className="rounded-full border border-accent-2/15 bg-black/30 px-3 py-1.5 text-xs text-muted sm:px-4 sm:py-2 sm:text-sm">{m}</span>
              ))}
            </div>
            <p className="mx-auto mt-4 max-w-[520px] text-xs leading-5 text-muted sm:text-sm sm:leading-6">
              This is a testing release, so Android may show an unverified app warning during install. Facing any issue?{" "}
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="font-bold text-emerald-300 underline decoration-emerald-300/40 underline-offset-4 transition hover:text-emerald-200">
                Contact us on WhatsApp
              </a>
            </p>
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
