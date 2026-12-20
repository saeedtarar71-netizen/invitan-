"use client";

import { useI18n } from "../LanguageProvider";
import { CornerFlourish, GoldDivider } from "../Ornaments";
import { Reveal, SectionLabel } from "../ui";

export function AnnouncementSection() {
  const { t } = useI18n();

  return (
    <section
      id="invito"
      className="relative scroll-mt-24 overflow-hidden bg-ivory py-24 text-jade-900 sm:py-32"
    >
      {/* Warm paper lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_0%,#fffbf2_0%,rgba(248,242,228,0)_58%)]"
      />
      <div
        aria-hidden="true"
        className="arabesque-ivory pointer-events-none absolute inset-0 opacity-50"
      />

      <CornerFlourish className="pointer-events-none absolute left-3 top-3 h-28 w-28 text-gold-600/30 sm:h-40 sm:w-40" />
      <CornerFlourish className="pointer-events-none absolute right-3 top-3 h-28 w-28 rotate-90 text-gold-600/30 sm:h-40 sm:w-40" />
      <CornerFlourish className="pointer-events-none absolute bottom-3 left-3 h-28 w-28 -rotate-90 text-gold-600/30 sm:h-40 sm:w-40" />
      <CornerFlourish className="pointer-events-none absolute bottom-3 right-3 h-28 w-28 rotate-180 text-gold-600/30 sm:h-40 sm:w-40" />

      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-6 text-center sm:px-8">
        <Reveal>
          <SectionLabel tone="onLight">{t.announcement.overline}</SectionLabel>
        </Reveal>

        <Reveal delay={0.08}>
          <h2 className="mt-5 font-display text-[clamp(1.9rem,4.6vw,3.3rem)] leading-[1.15] text-jade-900">
            {t.announcement.title}
          </h2>
        </Reveal>

        <Reveal delay={0.14} className="mt-6 w-56 sm:w-64">
          <GoldDivider className="w-full text-gold-600" />
        </Reveal>

        <Reveal delay={0.18}>
          <p className="mt-7 max-w-2xl font-serif text-lg leading-relaxed text-jade-800/85 sm:text-xl">
            {t.announcement.text}
          </p>
        </Reveal>

        <Reveal delay={0.24} className="mt-10 w-full">
          <figure className="relative overflow-hidden rounded-[2rem] border border-gold-600/25 bg-white/55 px-6 py-8 shadow-card backdrop-blur-sm sm:px-12 sm:py-10">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-2 rounded-[1.6rem] border border-gold-600/15"
            />
            <blockquote
              lang="ar"
              dir="rtl"
              className="relative font-arabic text-[1.4rem] leading-[2.1] tracking-normal text-jade-900 sm:text-[1.75rem]"
            >
              {t.announcement.verseAr}
            </blockquote>
            <figcaption className="relative mt-5">
              <p className="mx-auto max-w-xl font-serif text-base italic text-jade-800/70 sm:text-lg">
                {t.announcement.verseTranslation}
              </p>
              <p className="mt-3 font-display text-[10px] uppercase tracking-[0.3em] text-gold-700 sm:text-[11px]">
                {t.announcement.verseRef}
              </p>
            </figcaption>
          </figure>
        </Reveal>

        <Reveal delay={0.3}>
          <p className="mt-9 font-script text-[clamp(1.7rem,3.6vw,2.4rem)] text-jade-800">
            {t.announcement.signature}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
