import { Download, FolderOpen, Headphones, Infinity as InfinityIcon, ListMusic, Search, Sparkles } from "lucide-react";
import PhoneMockup from "@/components/PhoneMockup";

const FEATURES = [
  { icon: Sparkles, title: "For You, Personalised", text: "Your feed learns from every play, skip and search — gently. One song never takes over your home, and no single singer floods your queue." },
  { icon: InfinityIcon, title: "Endless Streaming", text: "For You, Online and Search all scroll forever. Keep going and the music keeps coming, just like the feeds you already love." },
  { icon: ListMusic, title: "Smart Queue", text: "Auto-next mixes artists and removes duplicate versions of the same song, so your queue always feels fresh — never the same track five times." },
  { icon: FolderOpen, title: "Offline Library", text: "Grant audio access once and your local music is scanned silently in the background. No hang, no rescanning every time you open the app." },
  { icon: Search, title: "Search That Flows", text: "Recent searches and suggestions appear the moment you tap the search box, and results keep loading as you scroll — songs, artists and albums." },
  { icon: Headphones, title: "Curated Mixes & Singles", text: "Taste-based trending, curated mixes and fresh singles, ordered around your genres and most-listened artists — not a fixed chart." },
];

function Logo() {
  return (
    <a href="#" className="flex items-center gap-2.5 text-xl font-extrabold tracking-tight">
      <span className="flex h-10 w-10 items-center justify-center gap-[3px] rounded-xl bg-gradient-to-br from-accent to-accent-2 shadow-[0_8px_24px_rgba(109,93,252,0.45)]" aria-hidden>
        {[10, 20, 14, 7].map((h, i) => (
          <i key={i} className="block w-[3.5px] rounded bg-white" style={{ height: h }} />
        ))}
      </span>
      Sound<span className="bg-gradient-to-r from-accent-2 to-cyan-glow bg-clip-text text-transparent">Mind</span>&nbsp;AI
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
      <div aria-hidden className="pointer-events-none fixed inset-0 bg-[radial-gradient(900px_500px_at_85%_-5%,rgba(109,93,252,0.28),transparent_60%),radial-gradient(700px_450px_at_-10%_30%,rgba(0,210,255,0.10),transparent_60%),radial-gradient(800px_500px_at_50%_110%,rgba(167,139,250,0.16),transparent_60%)]" />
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
          <PhoneMockup />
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
          <div className="grid gap-5 md:grid-cols-3">
            {[
              { title: "Home Feed", text: "Trending, mixes and singles arranged around your taste, with infinite scroll.", mock: [["Trending Mix", "For you", "from-[#00D2FF] to-[#6D5DFC]"], ["Fresh Singles", "New this week", "from-[#2DD4BF] to-[#3898FF]"]] },
              { title: "Search", text: "Tap the box for recents and suggestions, then scroll through endless results.", mock: [["Kaifi Khalil", "Artist", "from-[#6D5DFC] to-[#E85D75]"], ["Kahani Suno", "Kaifi Khalil", "from-[#F5B84C] to-[#E85D75]"]] },
              { title: "Smart Queue", text: "Up next is always a mix — different artists, no repeated versions.", mock: [["Chaap Tilak", "Abida Parveen", "from-[#6D5DFC] to-[#E85D75]"], ["Tum Hi Ho", "Arijit Singh", "from-[#00D2FF] to-[#6D5DFC]"], ["Kahani Suno", "Kaifi Khalil", "from-[#2DD4BF] to-[#3898FF]"]] },
            ].map((shot) => (
              <article key={shot.title} className="flex min-h-[320px] flex-col rounded-[30px] border border-accent-2/15 bg-gradient-to-b from-[#1E1030] to-surface p-6">
                <h3 className="mb-1.5 text-lg font-bold">{shot.title}</h3>
                <p className="mb-5 text-sm text-muted">{shot.text}</p>
                <div className="mt-auto rounded-[20px] border border-white/[0.07] bg-white/[0.04] p-4">
                  {shot.title === "Search" && (
                    <div className="mb-3 rounded-full bg-white/[0.07] px-4 py-2.5 text-sm text-muted">Songs, artists, albums…</div>
                  )}
                  {shot.mock.map(([t, s, art]) => (
                    <div key={t} className="flex items-center gap-2.5 py-1.5">
                      <div className={`h-[34px] w-[34px] flex-none rounded-[9px] bg-gradient-to-br ${art}`} />
                      <div className="text-sm">
                        {t}
                        <span className="block text-xs text-muted">{s}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="download" className="py-14">
          <div className="relative overflow-hidden rounded-[34px] border border-accent-2/35 bg-gradient-to-br from-accent/[0.22] to-cyan-glow/[0.08] px-6 py-14 text-center">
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
