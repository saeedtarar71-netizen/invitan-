"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { EVENT } from "@/lib/event";
import { EASE_IN_OUT, EASE_OUT } from "@/lib/motion";
import { LanguageToggle } from "./LanguageToggle";
import { useI18n } from "./LanguageProvider";
import { CornerFlourish, GoldDivider } from "./Ornaments";

type Phase = "idle" | "opening" | "leaving";

function Reveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 18 },
        show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE_OUT } },
        out: { opacity: 0, y: -10, transition: { duration: 0.4, ease: EASE_OUT } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * The first screen: a sealed invitation card. Tapping the gold seal fades the
 * card away and parts two emerald doors to reveal the celebration underneath.
 */
export function IntroCover({
  onOpened,
  skip = false,
}: {
  onOpened: () => void;
  skip?: boolean;
}) {
  const { t, lang } = useI18n();
  const [phase, setPhase] = useState<Phase>("idle");

  // Returning guests in the same tab glide straight through.
  useEffect(() => {
    if (!skip) return;
    const id = window.setTimeout(onOpened, 520);
    return () => window.clearTimeout(id);
  }, [skip, onOpened]);

  const skipping = skip && phase === "idle";

  const open = useCallback(() => {
    if (phase !== "idle" || skip) return;
    setPhase("opening");
    window.setTimeout(() => setPhase("leaving"), 560);
    window.setTimeout(onOpened, 1780);
  }, [phase, skip, onOpened]);

  const leaving = phase === "leaving" || skipping;
  const hideFace = leaving;

  return (
    <motion.div
      className="fixed inset-0 z-[100] overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label={t.cover.overline}
      animate={skipping ? { opacity: 0 } : { opacity: 1 }}
      transition={{ duration: 0.45, ease: EASE_OUT }}
      style={{ pointerEvents: leaving ? "none" : "auto" }}
    >
      {/* Left door */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-1/2 overflow-hidden bg-jade-950"
        animate={leaving ? { x: "-101%" } : { x: "0%" }}
        transition={{ duration: 1.15, ease: EASE_IN_OUT }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_25%_30%,#0c3628_0%,#061f18_48%,#03120e_100%)]" />
        <div className="arabesque absolute inset-0 opacity-40" />
        <div className="absolute inset-y-0 right-0 w-px bg-gradient-to-b from-transparent via-gold-400/70 to-transparent" />
        <div className="absolute inset-y-0 right-0 w-28 bg-gradient-to-l from-gold-400/10 to-transparent" />
      </motion.div>

      {/* Right door */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-y-0 right-0 w-1/2 overflow-hidden bg-jade-950"
        animate={leaving ? { x: "101%" } : { x: "0%" }}
        transition={{ duration: 1.15, ease: EASE_IN_OUT }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_75%_30%,#0c3628_0%,#061f18_48%,#03120e_100%)]" />
        <div className="arabesque absolute inset-0 opacity-40" />
        <div className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-gold-400/70 to-transparent" />
        <div className="absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-gold-400/10 to-transparent" />
      </motion.div>

      {/* Light spilling through the opening seam */}
      <motion.span
        aria-hidden="true"
        className="absolute inset-y-0 left-1/2 z-[5] w-[3px] -translate-x-1/2 bg-gradient-to-b from-transparent via-gold-200 to-transparent"
        animate={leaving ? { opacity: [0, 1, 0], scaleY: [0.4, 1, 1] } : { opacity: 0 }}
        transition={{ duration: 1.1, ease: EASE_OUT }}
      />

      {/* Card face */}
      <AnimatePresence>
        {!hideFace && (
          <motion.div
            key="cover"
            className="absolute inset-0 z-10 overflow-y-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: phase === "opening" ? 0 : 1 }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
          >
            <div className="relative flex min-h-full w-full flex-col items-center justify-center px-5 py-16 text-center sm:px-10 sm:py-20">
              {/* Gold frame + corner filigree */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 border border-gold-400/30 sm:inset-6 lg:inset-8"
              >
                <div className="absolute inset-1.5 border border-gold-400/10 sm:inset-2.5" />
              </div>
              <CornerFlourish className="pointer-events-none absolute left-2 top-2 h-24 w-24 text-gold-400/45 sm:left-4 sm:top-4 sm:h-40 sm:w-40 lg:h-52 lg:w-52" />
              <CornerFlourish className="pointer-events-none absolute right-2 top-2 h-24 w-24 rotate-90 text-gold-400/45 sm:right-4 sm:top-4 sm:h-40 sm:w-40 lg:h-52 lg:w-52" />
              <CornerFlourish className="pointer-events-none absolute bottom-2 right-2 h-24 w-24 rotate-180 text-gold-400/45 sm:bottom-4 sm:right-4 sm:h-40 sm:w-40 lg:h-52 lg:w-52" />
              <CornerFlourish className="pointer-events-none absolute bottom-2 left-2 h-24 w-24 -rotate-90 text-gold-400/45 sm:bottom-4 sm:left-4 sm:h-40 sm:w-40 lg:h-52 lg:w-52" />

              <div className="absolute end-5 top-5 z-20 sm:end-10 sm:top-9">
                <LanguageToggle />
              </div>

              <motion.div
                className="relative z-10 mt-10 flex w-full max-w-3xl flex-col items-center"
                initial="hidden"
                animate="show"
                variants={{
                  hidden: {},
                  show: {
                    transition: { staggerChildren: 0.11, delayChildren: 0.12 },
                  },
                }}
              >
                <motion.p
                  variants={{
                    hidden: { opacity: 0, y: 14 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE_OUT } },
                  }}
                  lang="ar"
                  dir="rtl"
                  className="font-arabic-display text-xl leading-[2] tracking-normal text-gold-200/95 sm:text-2xl lg:text-[1.9rem]"
                >
                  {t.cover.bismillah}
                </motion.p>
                {lang === "it" && (
                  <Reveal className="mt-1.5 hidden sm:block">
                    <p className="font-serif text-sm italic text-ivory/50 sm:text-base">
                      {t.cover.bismillahTranslation}
                    </p>
                  </Reveal>
                )}

                <Reveal className="mt-5 w-44 sm:mt-6 sm:w-56">
                  <GoldDivider className="w-full text-gold-400/80" />
                </Reveal>

                <Reveal className="mt-5 sm:mt-6">
                  <p className="font-display text-[11px] uppercase tracking-[0.4em] text-gold-300 sm:text-xs">
                    {t.cover.overline}
                  </p>
                </Reveal>

                {lang === "ar" ? (
                  <Reveal className="mt-4">
                    <h1 className="flex flex-col items-center">
                      <span className="gold-text font-script text-[clamp(2.8rem,12vw,6.5rem)]">
                        {t.cover.names}
                      </span>
                      <span
                        lang="it"
                        dir="ltr"
                        className="mt-1 font-script text-2xl text-gold-200/70 sm:text-3xl"
                      >
                        Saeed &amp; Sana
                      </span>
                    </h1>
                  </Reveal>
                ) : (
                  <Reveal className="mt-3">
                    <h1 className="flex flex-col items-center sm:flex-row sm:items-baseline sm:gap-4">
                      <span className="gold-text font-script text-[clamp(3.4rem,15vw,8.5rem)] leading-[0.95]">
                        {EVENT.groom.latin}
                      </span>
                      <span
                        aria-hidden="true"
                        className="my-1 font-serif text-[clamp(1.9rem,6vw,3.4rem)] italic text-gold-300 sm:my-0"
                      >
                        &amp;
                      </span>
                      <span className="gold-text font-script text-[clamp(3.4rem,15vw,8.5rem)] leading-[0.95]">
                        {EVENT.bride.latin}
                      </span>
                    </h1>
                  </Reveal>
                )}

                <Reveal className="mt-6">
                  <p className="font-display text-xs uppercase tracking-[0.3em] text-ivory/90 sm:text-base sm:tracking-[0.34em]">
                    {t.cover.date}
                  </p>
                  <p className="mt-2 font-serif text-base text-ivory/65 sm:text-lg">
                    {t.cover.time} · {t.cover.venue}
                  </p>
                </Reveal>

                <Reveal className="mt-9 flex flex-col items-center">
                  <button
                    type="button"
                    onClick={open}
                    aria-label={t.cover.cta}
                    className="group flex flex-col items-center gap-4 rounded-3xl"
                  >
                    <span className="anim-glow shine relative grid h-24 w-24 place-items-center overflow-hidden rounded-full bg-gradient-to-br from-gold-200 via-gold-400 to-gold-600 text-jade-950 ring-1 ring-gold-100/70 transition-transform duration-500 group-hover:scale-105 group-active:scale-95 sm:h-28 sm:w-28">
                      <span
                        aria-hidden="true"
                        className="absolute inset-[7px] rounded-full border border-jade-950/25"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute inset-[12px] rounded-full border border-jade-950/15"
                      />
                      <span
                        lang="it"
                        className="relative font-script text-3xl leading-none sm:text-4xl"
                      >
                        S&amp;S
                      </span>
                    </span>
                    <span className="font-display text-xs font-semibold uppercase tracking-[0.32em] text-gold-100 sm:text-[13px]">
                      {t.cover.cta}
                    </span>
                  </button>
                  <p className="mt-3 font-serif text-sm italic text-ivory/50">
                    {t.cover.hint}
                  </p>
                </Reveal>

                <Reveal className="mt-9 hidden flex-col items-center gap-1.5 sm:flex">
                  <p
                    className={`font-serif text-lg text-ivory/70 sm:text-xl ${
                      lang === "it" ? "italic" : ""
                    }`}
                  >
                    {t.cover.tagline}
                  </p>
                  <p className="font-display text-[10px] uppercase tracking-[0.4em] text-gold-300/60 sm:text-[11px]">
                    {t.cover.places}
                  </p>
                </Reveal>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
