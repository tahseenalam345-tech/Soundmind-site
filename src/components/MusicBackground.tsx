import { Music, Music2, Music3, Music4 } from "lucide-react";

const BARS = [42, 68, 30, 85, 55, 95, 38, 72, 48, 88, 34, 64, 78, 44, 92, 52, 36, 70, 58, 84, 40, 66, 50, 90, 32, 74, 46, 80, 56, 62];
const NOTES = [
  { Icon: Music, left: "6%", top: "62%", delay: "0s", size: 26 },
  { Icon: Music2, left: "14%", top: "30%", delay: "2.5s", size: 20 },
  { Icon: Music3, left: "86%", top: "55%", delay: "1.2s", size: 28 },
  { Icon: Music4, left: "92%", top: "24%", delay: "4s", size: 20 },
  { Icon: Music2, left: "72%", top: "78%", delay: "3.2s", size: 22 },
  { Icon: Music, left: "38%", top: "86%", delay: "5.5s", size: 18 },
];

export default function MusicBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(160deg,#0B0620_0%,#120A33_38%,#060913_72%,#0A1230_100%)]" />
      {/* Real app background artwork, kept faint so text stays readable */}
      <div className="absolute inset-y-0 right-0 w-[min(620px,90vw)] bg-cover bg-center opacity-[0.16] [mask-image:linear-gradient(to_left,black,transparent)]" style={{ backgroundImage: "url(https://res.cloudinary.com/duo55lhwh/image/upload/v1798357696/soundmind-site-2026/ly4dzsbflcgfeayk57ok.webp)" }} />
      <div className="orb absolute -top-32 right-[-8%] h-[520px] w-[520px] rounded-full bg-accent/35 blur-[110px]" />
      <div className="orb2 absolute left-[-10%] top-[28%] h-[460px] w-[460px] rounded-full bg-cyan-glow/20 blur-[120px]" />
      <div className="orb absolute bottom-[-18%] left-[38%] h-[480px] w-[480px] rounded-full bg-[#E85D75]/15 blur-[130px]" style={{ animationDelay: "4s" }} />
      {NOTES.map(({ Icon, left, top, delay, size }, i) => (
        <span key={i} className="note-float absolute text-accent-2/60" style={{ left, top, animationDelay: delay }}>
          <Icon style={{ width: size, height: size }} />
        </span>
      ))}
      <div className="absolute inset-x-0 bottom-0 flex h-[130px] items-end justify-center gap-[6px] opacity-[0.16] [mask-image:linear-gradient(to_top,black,transparent)]">
        {BARS.map((h, i) => (
          <span
            key={i}
            className="wave-bar w-[7px] rounded-t-full bg-gradient-to-t from-accent via-accent-2 to-cyan-glow"
            style={{ height: `${h}%`, animationDelay: `${(i % 9) * 0.14}s`, animationDuration: `${1.3 + (i % 5) * 0.18}s` }}
          />
        ))}
      </div>
    </div>
  );
}
