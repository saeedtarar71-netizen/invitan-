"use client";

import { useEffect, useRef, useState } from "react";
import { MapPin, Volume2, VolumeX } from "lucide-react";
import { createAmbient, type AmbientAudio } from "@/lib/ambientAudio";
import { EVENT } from "@/lib/event";
import { LanguageToggle } from "./LanguageToggle";
import { useI18n } from "./LanguageProvider";

const NAV_KEYS = ["details"] as const;

const NAV_HREFS: Record<(typeof NAV_KEYS)[number], string> = {
  details: "#dettagli",
};

function MusicToggle() {
  const { t } = useI18n();
  const [playing, setPlaying] = useState(false);
  const ambientRef = useRef<AmbientAudio | null>(null);

  useEffect(
    () => () => {
      ambientRef.current?.dispose();
      ambientRef.current = null;
    },
    [],
  );

  const toggle = async () => {
    try {
      if (!ambientRef.current) {
        ambientRef.current = createAmbient();
      }
      if (playing) {
        ambientRef.current.stop();
        setPlaying(false);
      } else {
        await ambientRef.current.start();
        setPlaying(true);
      }
    } catch {
      setPlaying(false);
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={playing}
      aria-label={playing ? t.common.musicOn : t.common.musicOff}
      title={playing ? t.common.musicOn : t.common.musicOff}
      className={`inline-flex h-10 items-center gap-2 rounded-full border px-3 transition-all duration-300 ${
        playing
          ? "border-gold-300/70 bg-gold-400/15 text-gold-100"
          : "border-gold-400/35 bg-jade-950/50 text-gold-200/80 hover:border-gold-300/60 hover:text-gold-100"
      }`}
    >
      {playing ? (
        <Volume2 size={15} aria-hidden="true" className="shrink-0" />
      ) : (
        <VolumeX size={15} aria-hidden="true" className="shrink-0" />
      )}
      <span className="hidden font-display text-[10px] font-semibold uppercase tracking-[0.22em] sm:inline">
        {t.common.music}
      </span>
    </button>
  );
}

export function SiteHeader() {
  const { t } = useI18n();
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 ${
        solid
          ? "border-gold-400/15 bg-jade-950/85 backdrop-blur-xl"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:h-20 sm:px-8">
        <a
          href="#top"
          aria-label={t.nav.home}
          className="group inline-flex items-center gap-2.5"
        >
          <span
            lang="it"
            className="grid h-10 w-10 place-items-center rounded-full border border-gold-400/50 bg-jade-950/50 font-script text-lg leading-none text-gold-200 transition-colors duration-300 group-hover:border-gold-300 group-hover:text-gold-100 sm:h-11 sm:w-11 sm:text-xl"
          >
            S&amp;S
          </span>
          <span
            lang="it"
            className="hidden font-display text-[10px] uppercase tracking-[0.34em] text-gold-200/60 xl:inline"
          >
            30 · 01 · 2027
          </span>
        </a>

        <nav aria-label={t.nav.label} className="hidden items-center gap-7 lg:flex">
          {NAV_KEYS.map((key) => (
            <a
              key={key}
              href={NAV_HREFS[key]}
              className="font-display text-[11px] font-medium uppercase tracking-[0.26em] text-gold-200/70 transition-colors duration-300 hover:text-gold-100"
            >
              {t.nav[key]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <MusicToggle />
          <LanguageToggle />
          <a
            href={EVENT.venue.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full border border-gold-400/45 px-4 py-2.5 font-display text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-100 transition-all duration-300 hover:border-gold-300 hover:bg-gold-400/10 sm:inline-flex"
          >
            <MapPin size={13} aria-hidden="true" className="shrink-0" />
            {t.details.mapCta}
          </a>
        </div>
      </div>
    </header>
  );
}
