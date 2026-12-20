"use client";

import type { Lang } from "@/lib/i18n";
import { useI18n } from "./LanguageProvider";

const OPTIONS: { code: Lang; label: string }[] = [
  { code: "it", label: "Italiano" },
  { code: "ar", label: "العربية" },
];

export function LanguageToggle({ className = "" }: { className?: string }) {
  const { lang, setLang, t } = useI18n();

  return (
    <div
      role="group"
      aria-label={t.common.language}
      className={`inline-flex items-center gap-0.5 rounded-full border border-gold-400/35 bg-jade-950/60 p-0.5 backdrop-blur-md ${className}`}
    >
      {OPTIONS.map(({ code, label }) => {
        const active = lang === code;
        return (
          <button
            key={code}
            type="button"
            lang={code}
            onClick={() => setLang(code)}
            aria-pressed={active}
            className={`rounded-full px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] transition-all duration-300 sm:px-3 sm:text-[11px] ${
              active
                ? "bg-gradient-to-br from-gold-200 via-gold-400 to-gold-600 text-jade-950 shadow-[0_8px_20px_-10px_rgba(210,178,124,0.95)]"
                : "text-gold-200/70 hover:text-gold-100"
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
