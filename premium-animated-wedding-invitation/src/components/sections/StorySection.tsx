"use client";

import { useI18n } from "../LanguageProvider";
import { CornerFlourish, GoldDivider, Rosette } from "../Ornaments";
import { Reveal, SectionLabel } from "../ui";

export function StorySection() {
  const { t } = useI18n();

  return (
    <section
      id="storia"
      className="relative scroll-mt-24 overflow-hidden bg-ivory py-24 text-jade-900 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_100%,#fffbf2_0%,rgba(248,242,228,0)_60%)]"
      />
      <div
        aria-hidden="true"
        className="arabesque-ivory pointer-events-none absolute inset-0 opacity-40"
      />
      <CornerFlourish className="pointer-events-none absolute right-3 top-3 h-28 w-28 rotate-90 text-gold-600/30 sm:h-40 sm:w-40" />
      <CornerFlourish className="pointer-events-none absolute bottom-3 left-3 h-28 w-28 -rotate-90 text-gold-600/30 sm:h-40 sm:w-40" />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col items-center text-center">
          <Reveal>
            <SectionLabel tone="onLight">{t.story.overline}</SectionLabel>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-5 font-display text-[clamp(1.9rem,4.8vw,3.4rem)] leading-tight text-jade-900">
              {t.story.title}
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-4 max-w-2xl font-serif text-lg text-jade-800/75 sm:text-xl">
              {t.story.subtitle}
            </p>
          </Reveal>
          <Reveal delay={0.16} className="mt-6 w-56 sm:w-64">
            <GoldDivider className="w-full text-gold-600" />
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3 lg:gap-7">
          {t.story.chapters.map((chapter, index) => (
            <Reveal key={chapter.number} delay={index * 0.1} className="h-full">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-gold-600/25 bg-white/60 p-7 shadow-card transition-transform duration-500 hover:-translate-y-1.5 sm:p-8">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-600/60 to-transparent"
                />
                <div className="flex items-center justify-between">
                  <span className="font-display text-4xl text-gold-600/45 sm:text-5xl">
                    {chapter.number}
                  </span>
                  <Rosette className="h-9 w-9 text-gold-600/50 transition-transform duration-700 group-hover:rotate-45" />
                </div>
                <p className="mt-6 font-display text-[10px] uppercase tracking-[0.34em] text-gold-700 sm:text-[11px]">
                  {chapter.place}
                </p>
                <h3 className="mt-2 font-display text-2xl text-jade-900 sm:text-[1.7rem]">
                  {chapter.title}
                </h3>
                <p className="mt-4 font-serif text-[1.05rem] leading-relaxed text-jade-800/80 sm:text-lg">
                  {chapter.text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
