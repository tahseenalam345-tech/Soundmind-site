"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export type Shot = { img: string; alt: string };

export default function ScreenshotGallery({ shots }: { shots: Shot[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const touchX = useRef<number | null>(null);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (dir: 1 | -1) =>
      setOpen((cur) => (cur === null ? cur : (cur + dir + shots.length) % shots.length)),
    [shots.length]
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, close, step]);

  const current = open === null ? null : shots[open];

  return (
    <>
      <div className="grid grid-cols-4 gap-2 sm:gap-4">
        {shots.map((shot, i) => (
          <button
            key={shot.img}
            type="button"
            onClick={() => setOpen(i)}
            aria-label={`Open screenshot: ${shot.alt}`}
            className="group mx-auto w-full max-w-[170px] cursor-zoom-in overflow-hidden rounded-[14px] border border-white/12 bg-black shadow-[0_16px_40px_rgba(0,0,0,0.5)] transition duration-500 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-2 sm:rounded-[20px]"
          >
            <Image
              src={shot.img}
              alt={shot.alt}
              width={540}
              height={1174}
              className="h-auto w-full transition duration-500 group-hover:scale-[1.03]"
            />
          </button>
        ))}
      </div>

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
          onClick={close}
          onTouchStart={(e) => {
            touchX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            touchX.current = null;
            if (Math.abs(dx) > 48) step(dx < 0 ? 1 : -1);
          }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close screenshot"
            className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            aria-label="Previous screenshot"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            className="absolute left-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20 sm:left-5"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            aria-label="Next screenshot"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            className="absolute right-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20 sm:right-5"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          <figure
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-full flex-col items-center gap-3"
          >
            <Image
              src={current.img}
              alt={current.alt}
              width={540}
              height={1174}
              className="h-auto max-h-[86dvh] w-auto max-w-[min(92vw,420px)] rounded-[24px] border border-white/15 object-contain shadow-[0_40px_90px_rgba(0,0,0,0.7)]"
            />
            <figcaption className="text-sm font-semibold text-white/70">
              {(open ?? 0) + 1} / {shots.length}
            </figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
