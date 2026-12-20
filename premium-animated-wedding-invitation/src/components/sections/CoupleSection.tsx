"use client";

import { EVENT } from "@/lib/event";
import { useI18n } from "../LanguageProvider";
import { ArchOutline, GoldDivider, Rosette } from "../Ornaments";
import { Reveal, SectionLabel } from "../ui";

export function CoupleSection() {
  const { t, lang } = useI18n();

  const people = [
    {
      role: t.couple.groom.role,
      name: lang === "ar" ? EVENT.groom.arabic : EVENT.groom.latin,
      alt: lang === "ar" ? EVENT.groom.latin : EVENT.groom.arabic,
      origin: t.couple.groom.origin,
      text: t.couple.groom.text,
    },
    {
      role: t.couple.bride.role,
      name: lang === "ar" ? EVENT.bride.arabic : EVENT.bride.latin,
      alt: lang === "ar" ? EVENT.bride.latin : EVENT.bride.arabic,
      origin: t.couple.bride.origin,
      text: t.couple.bride.text,
    },
  ];

  return (
    <section
      id="coppia"
      className="relative scroll-mt-24 overflow-hidden bg-jade-900 py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(100%_80%_at_50%_0%,rgba(25,102,78,0.55)_0%,rgba(6,31,24,0)_60%)]"
      />
      <div aria-hidden="true" className="arabesque absolute inset-0 opacity-30" />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col items-center text-center">
          <Reveal>
            <SectionLabel tone="onDark">{t.couple.overline}</SectionLabel>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-5 font-display text-[clamp(2rem,5vw,3.6rem)] leading-tight text-ivory">
              {t.couple.title}
            </h2>
          </Reveal>
          <Reveal delay={0.14} className="mt-6 w-56 sm:w-64">
            <GoldDivider className="w-full text-gold-400/80" />
          </Reveal>
        </div>

        <div className="mt-14 grid items-stretch gap-6 md:grid-cols-[1fr_auto_1fr] md:gap-3 lg:gap-7">
          {people.map((person, index) => (
            <div key={person.role} className="contents">
              {index === 1 && (
                <div className="order-2 flex items-center justify-center py-1 md:order-none md:py-0">
                  <Reveal delay={0.12}>
                    <div className="relative grid h-20 w-20 place-items-center rounded-full border border-gold-400/40 bg-jade-950/60">
                      <span
                        aria-hidden="true"
                        className="anim-spin-slow absolute inset-1 rounded-full border border-dashed border-gold-400/35"
                      />
                      <span lang="it" className="gold-text font-script text-3xl leading-none">
                        S&amp;S
                      </span>
                    </div>
                  </Reveal>
                </div>
              )}

              <Reveal
                delay={index * 0.08}
                className={`order-1 h-full ${index === 1 ? "order-3 md:order-none" : "md:order-none"}`}
              >
                <article className="relative flex h-full flex-col items-center overflow-hidden rounded-[2.5rem] border border-gold-400/25 bg-gradient-to-b from-jade-800/70 via-jade-900/80 to-jade-950/90 px-6 pb-10 pt-12 text-center shadow-luxe sm:px-9 sm:pb-12 sm:pt-14">
                  <ArchOutline className="pointer-events-none absolute inset-x-5 bottom-5 top-40 text-gold-400/25 sm:top-44" />
                  <Rosette className="relative h-12 w-12 shrink-0 text-gold-300/80" />
                  <p className="relative mt-5 font-display text-[10px] uppercase tracking-[0.4em] text-gold-300/80 sm:text-[11px]">
                    {person.role}
                  </p>
                  <h3 className="relative mt-2">
                    <span className="gold-text font-script text-[clamp(3rem,8vw,4.6rem)]">
                      {person.name}
                    </span>
                  </h3>
                  <p
                    lang={lang === "ar" ? "it" : "ar"}
                    dir={lang === "ar" ? "ltr" : "rtl"}
                    className={`relative mt-1 tracking-normal text-gold-200/70 ${
                      lang === "ar"
                        ? "font-script text-2xl"
                        : "font-arabic-display text-2xl"
                    }`}
                  >
                    {person.alt}
                  </p>
                  <p className="relative mt-4 font-display text-[10px] uppercase tracking-[0.32em] text-ivory/60 sm:text-[11px]">
                    {person.origin}
                  </p>
                  <GoldDivider className="relative mt-2 w-44 shrink-0 text-gold-400/70" />
                  <p className="relative mt-3 max-w-sm font-serif text-[1.08rem] leading-relaxed text-ivory/75 sm:text-lg">
                    {person.text}
                  </p>
                </article>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
