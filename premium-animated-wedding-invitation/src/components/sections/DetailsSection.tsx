"use client";

import Image from "next/image";
import {
  CalendarDays,
  CalendarPlus,
  Clock,
  ExternalLink,
  MapPin,
  Sparkles,
} from "lucide-react";
import { CALENDAR_URL, EVENT } from "@/lib/event";
import { btnGhost, btnGold } from "@/lib/ui-classes";
import { useI18n } from "../LanguageProvider";
import { CornerFlourish, GoldDivider } from "../Ornaments";
import { Reveal, SectionLabel } from "../ui";

export function DetailsSection() {
  const { t } = useI18n();

  const cards = [
    { icon: CalendarDays, ...t.details.cards.date },
    { icon: Clock, ...t.details.cards.time },
    { icon: MapPin, ...t.details.cards.venue },
    { icon: Sparkles, ...t.details.cards.dress },
  ];

  return (
    <section
      id="dettagli"
      className="relative scroll-mt-24 overflow-hidden bg-jade-900 py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(100%_80%_at_50%_0%,rgba(25,102,78,0.5)_0%,rgba(6,31,24,0)_60%)]"
      />
      <div aria-hidden="true" className="arabesque absolute inset-0 opacity-30" />

      <CornerFlourish className="pointer-events-none absolute left-3 top-3 h-28 w-28 text-gold-400/30 sm:h-40 sm:w-40" />
      <CornerFlourish className="pointer-events-none absolute right-3 top-3 h-28 w-28 rotate-90 text-gold-400/30 sm:h-40 sm:w-40" />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col items-center text-center">
          <Reveal>
            <SectionLabel tone="onDark">{t.details.overline}</SectionLabel>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-5 font-display text-[clamp(2rem,5vw,3.6rem)] leading-tight text-ivory">
              {t.details.title}
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-4 max-w-2xl font-serif text-lg text-ivory/70 sm:text-xl">
              {t.details.subtitle}
            </p>
          </Reveal>
          <Reveal delay={0.16} className="mt-6 w-56 sm:w-64">
            <GoldDivider className="w-full text-gold-400/80" />
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <Reveal key={card.label} delay={index * 0.07} className="h-full">
                <article className="relative flex h-full flex-col items-start overflow-hidden rounded-[1.75rem] border border-gold-400/25 bg-jade-950/40 p-6 backdrop-blur-sm transition-colors duration-500 hover:border-gold-300/50 sm:p-7">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-gold-400/60 to-transparent"
                  />
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold-400/35 bg-gold-400/10 text-gold-200">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <p className="mt-5 font-display text-[10px] uppercase tracking-[0.3em] text-gold-300/80 sm:text-[11px]">
                    {card.label}
                  </p>
                  <p className="mt-2 font-display text-xl leading-snug text-ivory sm:text-[1.35rem]">
                    {card.value}
                  </p>
                  <p className="mt-1.5 font-serif text-base leading-snug text-ivory/60">
                    {card.sub}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
          <Reveal>
            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-t-[7rem] rounded-b-[2rem] border border-gold-400/35 shadow-luxe">
                <Image
                  src="/images/riad.jpg"
                  alt={`${t.details.venueTitle} — ${t.details.cards.venue.sub}`}
                  fill
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="object-cover transition-transform duration-[1600ms] ease-out hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-jade-950/80 via-jade-950/10 to-transparent"
                />
                <p className="absolute inset-x-0 bottom-5 px-6 text-center font-display text-[10px] uppercase tracking-[0.28em] text-gold-100/90 sm:text-[11px]">
                  {t.hero.venue}
                </p>
              </div>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2 -z-0 rounded-t-[7.6rem] rounded-b-[2.5rem] border border-gold-400/20"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="text-center lg:text-start">
              <h3 className="font-display text-[clamp(2rem,4.4vw,3rem)] leading-tight text-ivory">
                {t.details.venueTitle}
              </h3>
              <p className="mt-2 font-display text-[11px] uppercase tracking-[0.32em] text-gold-300/80">
                {t.details.cards.venue.sub}
              </p>
              <p className="mx-auto mt-5 max-w-xl font-serif text-lg leading-relaxed text-ivory/70 sm:text-xl lg:mx-0">
                {t.details.venueText}
              </p>
              <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
                <a
                  href={EVENT.venue.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={btnGold}
                >
                  <MapPin size={15} aria-hidden="true" className="shrink-0" />
                  {t.details.mapCta}
                  <ExternalLink size={13} aria-hidden="true" className="shrink-0 opacity-70" />
                </a>
                <a
                  href={CALENDAR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={btnGhost}
                >
                  <CalendarPlus size={15} aria-hidden="true" className="shrink-0" />
                  {t.details.calendarCta}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
