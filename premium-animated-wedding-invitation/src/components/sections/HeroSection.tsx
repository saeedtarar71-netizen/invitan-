"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ExternalLink, MapPin } from "lucide-react";
import { CALENDAR_URL, EVENT } from "@/lib/event";
import { EASE_OUT } from "@/lib/motion";
import { btnGhost, btnGold } from "@/lib/ui-classes";
import { Countdown } from "../Countdown";
import { useI18n } from "../LanguageProvider";
import { CornerFlourish, Rosette } from "../Ornaments";
import { GoldParticles, SectionLabel } from "../ui";

export function HeroSection() {
  const { t, lang } = useI18n();
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const backgroundScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.16]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "24%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative isolate flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 pb-16 pt-28 sm:px-8 sm:pb-20 sm:pt-32"
    >
      {/* Cinematic backdrop */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ y: backgroundY, scale: backgroundScale }}
      >
        <Image
          src="/images/hero-arch.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-jade-950/72" />
        <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_50%_35%,rgba(3,18,14,0.1)_0%,rgba(3,18,14,0.55)_55%,rgba(3,18,14,0.96)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-b from-transparent to-jade-950" />
        <div className="arabesque absolute inset-0 opacity-25" />
      </motion.div>

      <GoldParticles className="z-[1]" />

      {/* Gold frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 z-[2] hidden border border-gold-400/20 sm:inset-6 sm:block lg:inset-8"
      >
        <CornerFlourish className="absolute -left-3 -top-3 h-28 w-28 text-gold-400/45 lg:h-36 lg:w-36" />
        <CornerFlourish className="absolute -right-3 -top-3 h-28 w-28 rotate-90 text-gold-400/45 lg:h-36 lg:w-36" />
        <CornerFlourish className="absolute -bottom-3 -right-3 h-28 w-28 rotate-180 text-gold-400/45 lg:h-36 lg:w-36" />
        <CornerFlourish className="absolute -bottom-3 -left-3 h-28 w-28 -rotate-90 text-gold-400/45 lg:h-36 lg:w-36" />
      </div>

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: EASE_OUT }}
        >
          <Rosette className="anim-spin-slow h-11 w-11 text-gold-300/80 sm:h-14 sm:w-14" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: EASE_OUT }}
          className="mt-5"
        >
          <SectionLabel tone="onDark">{t.hero.overline}</SectionLabel>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.42, ease: EASE_OUT }}
          className="mt-4 w-full sm:mt-5"
        >
          <h1 className="flex flex-col items-center">
            {lang === "ar" ? (
              <span className="gold-text font-script text-[clamp(2.8rem,13vw,7rem)]">
                {t.cover.names}
              </span>
            ) : (
              <span className="flex flex-col items-center sm:flex-row sm:items-baseline sm:gap-5">
                <span className="gold-text font-script text-[clamp(3.4rem,15vw,9.5rem)] leading-[0.95]">
                  {EVENT.groom.latin}
                </span>
                <span
                  aria-hidden="true"
                  className="my-1 font-serif text-[clamp(1.9rem,5.5vw,3.2rem)] italic text-gold-300/90 sm:my-0"
                >
                  &amp;
                </span>
                <span className="gold-text font-script text-[clamp(3.4rem,15vw,9.5rem)] leading-[0.95]">
                  {EVENT.bride.latin}
                </span>
              </span>
            )}
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.58, ease: EASE_OUT }}
          className={`mt-5 max-w-xl font-serif text-lg text-ivory/75 sm:text-xl ${
            lang === "it" ? "italic" : ""
          }`}
        >
          {t.hero.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.68, ease: EASE_OUT }}
          className="mt-7 flex w-full flex-col items-center"
        >
          <p className="font-display text-xs uppercase tracking-[0.28em] text-gold-100 sm:text-sm sm:tracking-[0.36em]">
            {t.hero.dateLine}
          </p>
          <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 font-serif text-base text-ivory/70 sm:text-lg">
            <span>{t.hero.timeLine}</span>
            <span aria-hidden="true" className="h-1 w-1 rotate-45 bg-gold-400/70" />
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={14} className="shrink-0 text-gold-300" aria-hidden="true" />
              {t.hero.venue}
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.78, ease: EASE_OUT }}
          className="mt-8 w-full"
        >
          <Countdown />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.9, ease: EASE_OUT }}
          className="mt-9 flex w-full flex-col items-center gap-3 sm:flex-row sm:justify-center"
        >
          <a href="#dettagli" className={btnGold}>
            {t.hero.ctaPrimary}
            <ArrowDown size={14} aria-hidden="true" className="shrink-0" />
          </a>
          <a
            href={CALENDAR_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={btnGhost}
          >
            {t.hero.ctaSecondary}
            <ExternalLink size={13} aria-hidden="true" className="shrink-0 opacity-70" />
          </a>
        </motion.div>

        <motion.a
          href="#invito"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.15 }}
          className="mt-10 inline-flex flex-col items-center gap-2.5 text-gold-200/60 transition-colors hover:text-gold-100"
        >
          <span className="font-display text-[9px] uppercase tracking-[0.4em] sm:text-[10px]">
            {t.common.scroll}
          </span>
          <span
            aria-hidden="true"
            className="relative block h-10 w-px overflow-hidden bg-gold-400/25"
          >
            <span className="absolute inset-x-0 top-0 h-4 animate-bounce bg-gold-300" />
          </span>
        </motion.a>
      </motion.div>
    </section>
  );
}
