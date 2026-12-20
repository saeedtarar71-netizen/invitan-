"use client";

import { useEffect, useState } from "react";
import { EVENT } from "@/lib/event";
import { localizeDigits } from "@/lib/i18n";
import { useI18n } from "./LanguageProvider";

export function Countdown({
  tone = "onDark",
  className = "",
}: {
  tone?: "onDark" | "onLight";
  className?: string;
}) {
  const { t, lang } = useI18n();
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    const update = () => setRemaining(Math.max(0, EVENT.startUtcMs - Date.now()));
    // First reading lands on the next task so the effect body stays side-effect free.
    const first = window.setTimeout(update, 0);
    const id = window.setInterval(update, 1000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
    };
  }, []);

  const safe = remaining ?? 0;
  const cells = [
    { value: Math.floor(safe / 86_400_000), label: t.countdown.days },
    { value: Math.floor(safe / 3_600_000) % 24, label: t.countdown.hours },
    { value: Math.floor(safe / 60_000) % 60, label: t.countdown.minutes },
    { value: Math.floor(safe / 1000) % 60, label: t.countdown.seconds },
  ];

  const light = tone === "onLight";
  const done = remaining !== null && remaining <= 0;

  return (
    <div className={className}>
      <p
        className={`font-display text-[10px] uppercase tracking-[0.34em] sm:text-[11px] ${
          light ? "text-gold-700" : "text-gold-300/85"
        }`}
      >
        {done ? t.countdown.today : t.countdown.title}
      </p>

      {!done && (
        <div className="mt-4 flex items-stretch justify-center gap-2 sm:gap-3.5">
          {cells.map((cell) => (
            <div
              key={cell.label}
              className={`relative min-w-[66px] overflow-hidden rounded-2xl border px-2 py-3 text-center backdrop-blur-sm sm:min-w-[92px] sm:px-4 sm:py-4 ${
                light
                  ? "border-gold-600/30 bg-white/60"
                  : "border-gold-400/25 bg-jade-950/45"
              }`}
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-gold-400/70 to-transparent"
              />
              <span
                className={`block font-display text-2xl leading-none tabular-nums sm:text-4xl ${
                  light ? "text-jade-900" : "gold-text"
                }`}
              >
                {remaining === null
                  ? "––"
                  : localizeDigits(String(cell.value).padStart(2, "0"), lang)}
              </span>
              <span
                className={`mt-2 block font-display text-[9px] uppercase tracking-[0.24em] sm:text-[10px] ${
                  light ? "text-jade-800/70" : "text-ivory/60"
                }`}
              >
                {cell.label}
              </span>
            </div>
          ))}
        </div>
      )}
      <span className="sr-only" role="timer" aria-live="off">
        {done ? t.countdown.today : ""}
      </span>
    </div>
  );
}
