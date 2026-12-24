"use client";

import { useState } from "react";
import { Play } from "lucide-react";

const GENRES = ["All", "Bollywood", "Punjabi", "Coke Studio", "Qawali"] as const;

const CARDS: Record<string, { title: string; sub: string; art: string }[]> = {
  All: [
    { title: "Latest Hits Mix", sub: "Bollywood · Updated daily", art: "from-[#6D5DFC] to-[#E85D75]" },
    { title: "Pakistani Trending", sub: "Top tracks in Pakistan", art: "from-[#00D2FF] to-[#6D5DFC]" },
    { title: "Coke Studio", sub: "Live sessions", art: "from-[#F5B84C] to-[#E85D75]" },
    { title: "Sufi & Qawali", sub: "Timeless classics", art: "from-[#2DD4BF] to-[#3898FF]" },
  ],
  Bollywood: [
    { title: "Latest Hits Mix", sub: "Bollywood · Updated daily", art: "from-[#6D5DFC] to-[#E85D75]" },
    { title: "Romantic Bollywood", sub: "Slow and soulful", art: "from-[#E85D75] to-[#F5B84C]" },
    { title: "Arijit Singh Mix", sub: "Because you listened", art: "from-[#00D2FF] to-[#6D5DFC]" },
    { title: "90s Bollywood Gold", sub: "Evergreen classics", art: "from-[#2DD4BF] to-[#3898FF]" },
  ],
  Punjabi: [
    { title: "Punjabi Trending", sub: "Top tracks this week", art: "from-[#F5B84C] to-[#E85D75]" },
    { title: "Punjabi Hits Mix", sub: "Updated daily", art: "from-[#6D5DFC] to-[#00D2FF]" },
    { title: "Sad Punjabi", sub: "Late-night mood", art: "from-[#3898FF] to-[#6D5DFC]" },
    { title: "Bhangra Energy", sub: "Full volume", art: "from-[#2DD4BF] to-[#F5B84C]" },
  ],
  "Coke Studio": [
    { title: "Coke Studio", sub: "Live sessions", art: "from-[#F5B84C] to-[#E85D75]" },
    { title: "Pasoori & More", sub: "Most loved sessions", art: "from-[#E85D75] to-[#6D5DFC]" },
    { title: "Sufi Sessions", sub: "Soulful evenings", art: "from-[#2DD4BF] to-[#3898FF]" },
    { title: "New Season", sub: "Fresh releases", art: "from-[#00D2FF] to-[#6D5DFC]" },
  ],
  Qawali: [
    { title: "Sufi & Qawali", sub: "Timeless classics", art: "from-[#2DD4BF] to-[#3898FF]" },
    { title: "Nusrat Fateh Ali Khan", sub: "The legend", art: "from-[#6D5DFC] to-[#E85D75]" },
    { title: "Abida Parveen", sub: "Sufi queen", art: "from-[#F5B84C] to-[#6D5DFC]" },
    { title: "Rahat Fateh Ali Khan", sub: "Modern qawali", art: "from-[#00D2FF] to-[#2DD4BF]" },
  ],
};

export default function PhoneMockup() {
  const [genre, setGenre] = useState<(typeof GENRES)[number]>("All");
  return (
    <div className="flex justify-center">
      <div className="phone-float w-[min(320px,84vw)] aspect-[9/19] rounded-[42px] border border-accent-2/35 bg-[#0A0F1F] p-3.5 shadow-[0_40px_90px_rgba(0,0,0,0.65),0_0_80px_rgba(109,93,252,0.30)]">
        <div className="flex h-full flex-col overflow-hidden rounded-[32px] bg-gradient-to-b from-[#1E1030] to-surface p-4">
          <p className="text-xs text-muted">Good evening</p>
          <h3 className="text-xl font-extrabold tracking-tight">For You</h3>
          <div className="my-3.5 flex flex-wrap gap-1.5" role="tablist" aria-label="Genres">
            {GENRES.map((g) => (
              <button
                key={g}
                role="tab"
                aria-selected={genre === g}
                onClick={() => setGenre(g)}
                className={`rounded-full px-3 py-1 text-[0.68rem] font-bold transition ${genre === g ? "bg-gradient-to-br from-accent to-[#8B5CF6] text-white" : "bg-white/[0.06] text-muted hover:text-mist"}`}
              >
                {g}
              </button>
            ))}
          </div>
          <p className="mb-2 text-[0.8rem] font-extrabold">Trending Now</p>
          <div className="grid grid-cols-2 gap-2.5">
            {CARDS[genre].map((c) => (
              <div key={c.title} className="rounded-2xl border border-white/[0.06] bg-white/[0.045] p-2.5">
                <div className={`mb-2 h-[62px] rounded-[11px] bg-gradient-to-br ${c.art}`} />
                <b className="block text-[0.72rem] leading-tight">{c.title}</b>
                <span className="text-[0.64rem] text-muted">{c.sub}</span>
              </div>
            ))}
          </div>
          <p className="mb-1 mt-3 text-[0.8rem] font-extrabold">Because You Listened</p>
          {[
            ["Afreen Afreen", "Rahat Fateh Ali Khan", "from-[#6D5DFC] to-[#E85D75]"],
            ["Chaap Tilak", "Abida Parveen", "from-[#F5B84C] to-[#E85D75]"],
          ].map(([t, a, art]) => (
            <div key={t} className="flex items-center gap-2.5 py-2">
              <div className={`h-[38px] w-[38px] flex-none rounded-[10px] bg-gradient-to-br ${art}`} />
              <div>
                <b className="block text-[0.74rem] leading-tight">{t}</b>
                <span className="text-[0.66rem] text-muted">{a}</span>
              </div>
            </div>
          ))}
          <div className="mt-auto flex items-center gap-2.5 rounded-[18px] border border-accent-2/20 bg-[#17233D]/95 px-3 py-2.5">
            <div className="flex h-[42px] w-[42px] flex-none items-center justify-center rounded-xl bg-gradient-to-br from-accent to-cyan-glow">
              <Play className="h-4 w-4 fill-white text-white" />
            </div>
            <div>
              <b className="block text-[0.76rem] leading-tight">Afreen Afreen</b>
              <span className="text-[0.66rem] text-muted">Now playing</span>
            </div>
            <div className="ml-auto flex h-5 items-end gap-[3px]" aria-hidden>
              {[0, 0.18, 0.36, 0.1].map((d, i) => (
                <i key={i} className="eq-bar block w-[3.5px] rounded bg-gradient-to-b from-cyan-glow to-accent" style={{ animationDelay: `${d}s` }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
