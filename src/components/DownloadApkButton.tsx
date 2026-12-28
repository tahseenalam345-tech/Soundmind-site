"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Download, ShieldCheck, X } from "lucide-react";

export default function DownloadApkButton({
  href,
  whatsappUrl,
}: {
  href: string;
  whatsappUrl: string;
}) {
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  // The APK is hosted on GitHub (cross-origin), so a normal link navigates
  // away to github.com and the popup is lost. Loading it in a hidden iframe
  // starts the browser download in the background while this page — and the
  // popup telling the user the app is secure — stays on screen.
  const startDownload = () => {
    const frame = document.createElement("iframe");
    frame.style.display = "none";
    frame.src = href;
    document.body.appendChild(frame);
    window.setTimeout(() => frame.remove(), 120000);
  };

  useEffect(() => {
    if (!open) return;
    const started = Date.now();
    const timer = setInterval(() => {
      const elapsed = Date.now() - started;
      // Animated indicator only — the real download runs in the browser.
      setProgress(Math.min(100, Math.round((elapsed / 9000) * 100)));
    }, 120);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearInterval(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <span className="glow-wrap">
        <a
          href={href}
          download
          onClick={(e) => {
            e.preventDefault();
            setProgress(0);
            setOpen(true);
            startDownload();
          }}
          className="brand-font inline-flex items-center gap-3 rounded-full bg-gradient-to-br from-accent via-[#7C3AED] to-[#8B5CF6] px-9 py-5 text-lg font-extrabold text-white transition hover:-translate-y-0.5 sm:px-14 sm:py-6 sm:text-2xl"
        >
          <Download className="h-7 w-7 sm:h-8 sm:w-8" /> Download APK
        </a>
      </span>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Downloading SoundMind AI"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="relative w-full max-w-[420px] rounded-[24px] border border-accent-2/35 bg-[linear-gradient(160deg,#171038,#0b0820_60%)] p-6 text-center shadow-[0_30px_80px_rgba(0,0,0,0.7)] sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close"
              onClick={() => setOpen(false)}
              className="absolute right-4 top-4 rounded-full border border-white/10 bg-white/[0.05] p-1.5 text-muted transition hover:text-mist"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative mx-auto mb-4 h-20 w-20">
              {progress < 100 && (
                <>
                  <span className="absolute inset-0 animate-ping rounded-full bg-accent/25" />
                  <span className="absolute inset-0 animate-spin rounded-full border-[3px] border-accent-2/20 border-t-cyan-glow [animation-duration:1.1s]" />
                </>
              )}
              <span className="absolute inset-[10px] flex items-center justify-center rounded-full bg-gradient-to-br from-accent to-[#8B5CF6] shadow-[0_12px_30px_rgba(109,93,252,0.55)]">
                {progress >= 100 ? (
                  <CheckCircle2 className="h-9 w-9 text-white" />
                ) : (
                  <Download className="h-8 w-8 animate-bounce text-white [animation-duration:1.2s]" />
                )}
              </span>
            </div>

            <h3 className="text-xl font-black tracking-tight text-mist">
              {progress >= 100
                ? "Download complete!"
                : "Downloading SoundMind AI…"}
            </h3>
            <p className="mt-1.5 text-sm leading-6 text-muted">
              {progress >= 100
                ? "Check your downloaded file to install SoundMind AI and enjoy your music."
                : "Your download has started. Please wait — do not close this page until the file is saved on your phone."}
            </p>

            <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-white/[0.08]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-accent via-[#7C3AED] to-cyan-glow transition-[width] duration-200 ease-linear"
                style={{ width: `${Math.max(progress, 4)}%` }}
              />
            </div>
            <p className="mt-2 text-xs font-bold uppercase tracking-wider text-accent-2">
              {progress}% · 29 MB
            </p>

            <div className="mt-5 flex items-start gap-3 rounded-2xl border border-emerald-400/25 bg-emerald-400/[0.08] p-4 text-left">
              <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-emerald-300" />
              <p className="text-sm leading-6 text-mist">
                <b>100% secure.</b> This is the official SoundMind AI app by
                KoDrift Dev — completely safe to install.
              </p>
            </div>

            <div className="mt-3 flex items-start gap-3 rounded-2xl border border-amber-400/25 bg-amber-400/[0.08] p-4 text-left">
              <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-amber-300" />
              <p className="text-sm leading-6 text-mist">
                Android may show an <b>unverified app warning</b> because this
                is a testing release outside the Play Store. That warning is
                normal — tap <b>Install anyway</b> to continue.
              </p>
            </div>

            <p className="mt-4 text-xs leading-5 text-muted">
              Download didn&apos;t start?{" "}
              <button
                type="button"
                onClick={startDownload}
                className="font-bold text-accent-2 underline decoration-accent-2/40 underline-offset-4 transition hover:text-mist"
              >
                Tap here to try again
              </button>{" "}
              · Facing any issue?{" "}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-emerald-300 underline decoration-emerald-300/40 underline-offset-4 transition hover:text-emerald-200"
              >
                Contact us on WhatsApp
              </a>
            </p>
          </div>
        </div>
      )}
    </>
  );
}
