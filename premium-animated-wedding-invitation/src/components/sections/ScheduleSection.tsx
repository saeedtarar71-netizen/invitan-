"use client";

import { useI18n } from "../LanguageProvider";
import { CornerFlourish, GoldDivider, Rosette } from "../Ornaments";
import { Reveal, SectionLabel } from "../ui";

export function ScheduleSection() {
  const { t } = useI18n();
  const lastIndex = t.schedule.items.length - 1;

  return (
    <section
      id="programma"
      className="relative scroll-mt-24 overflow-hidden bg-ivory py-24 text-jade-900 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_0%,#fffbf2_0%,rgba(248,242,228,0)_58%)]"
      />
      <div
        aria-hidden="true"
        className="arabesque-ivory pointer-events-none absolute inset-0 opacity-40"
      />
      <CornerFlourish className="pointer-events-none absolute left-3 top-3 h-28 w-28 text-gold-600/30 sm:h-40 sm:w-40" />
      <CornerFlourish className="pointer-events-none absolute bottom-3 right-3 h-28 w-28 rotate-180 text-gold-600/30 sm:h-40 sm:w-40" />

      <div className="relative mx-auto max-w-4xl px-6 sm:px-8">
        <div className="flex flex-col items-center text-center">
          <Reveal>
            <SectionLabel tone="onLight">{t.schedule.overline}</SectionLabel>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-5 font-display text-[clamp(1.9rem,4.8vw,3.4rem)] leading-tight text-jade-900">
              {t.schedule.title}
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-4 max-w-xl font-serif text-lg text-jade-800/75 sm:text-xl">
              {t.schedule.subtitle}
            </p>
          </Reveal>
          <Reveal delay={0.16} className="mt-6 w-56 sm:w-64">
            <GoldDivider className="w-full text-gold-600" />
          </Reveal>
        </div>

        <ol className="mt-14">
          {t.schedule.items.map((item, index) => (
            <li key={item.title}>
              <Reveal delay={index * 0.05}>
                <div className="grid grid-cols-[4.5rem_1fr] gap-x-4 sm:grid-cols-[7.5rem_1fr] sm:gap-x-8">
                  <p className="pt-0.5 text-end font-display text-base leading-snug text-gold-700 sm:text-xl">
                    {item.time}
                  </p>
                  <div
                    className={`relative border-s border-gold-600/25 ps-6 sm:ps-10 ${
                      index === lastIndex ? "pb-0" : "pb-9 sm:pb-11"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute top-1.5 h-3 w-3 rounded-full bg-gold-600 ring-4 ring-gold-600/15"
                      style={{ insetInlineStart: "-6.5px" }}
                    />
                    <h3 className="font-display text-xl leading-snug text-jade-900 sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 font-serif text-[1.05rem] leading-relaxed text-jade-800/75 sm:text-lg">
                      {item.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal className="mt-12 flex justify-center">
          <Rosette className="h-10 w-10 text-gold-600/50" />
        </Reveal>
      </div>
    </section>
  );
}
