"use client";

import { ChevronUp } from "lucide-react";
import { EVENT } from "@/lib/event";
import { useI18n } from "../LanguageProvider";
import { GoldDivider, Rosette } from "../Ornaments";

export function Footer() {
  const { t, lang } = useI18n();
  const couple =
    lang === "ar"
      ? `${EVENT.groom.arabic} و${EVENT.bride.arabic}`
      : `${EVENT.groom.latin} & ${EVENT.bride.latin}`;

  return (
    <footer className="relative overflow-hidden bg-jade-950 pb-14 pt-20 text-center sm:pb-16 sm:pt-24">
      <div aria-hidden="true" className="arabesque absolute inset-0 opacity-35" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_0%,rgba(25,102,78,0.35)_0%,rgba(3,18,14,0)_65%)]"
      />
      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-6">
        <Rosette className="h-14 w-14 text-gold-400/70" />
        <p className="mt-6 font-script text-[clamp(2.6rem,7vw,4rem)] leading-tight">
          <span className="gold-text">{couple}</span>
        </p>
        <p className="mt-3 font-display text-[11px] uppercase tracking-[0.4em] text-gold-300/80">
          {lang === "ar" ? "٣٠ · ٠١ · ٢٠٢٧" : "30 · 01 · 2027"}
        </p>
        <GoldDivider className="mt-6 w-52 text-gold-400/70 sm:w-64" />
        <p
          className={`mt-6 font-serif text-lg text-ivory/70 sm:text-xl ${
            lang === "it" ? "italic" : ""
          }`}
        >
          {t.footer.line}
        </p>
        <p className="mt-2 text-sm text-ivory/45">{t.footer.place}</p>
        <a
          href="#top"
          className="mt-9 inline-flex items-center gap-2 rounded-full border border-gold-400/35 px-5 py-3 font-display text-[10px] font-semibold uppercase tracking-[0.26em] text-gold-200 transition-all duration-300 hover:border-gold-300 hover:bg-gold-400/10 hover:text-gold-100 sm:text-[11px]"
        >
          <ChevronUp size={14} aria-hidden="true" />
          {t.common.backToTop}
        </a>
      </div>
    </footer>
  );
}
