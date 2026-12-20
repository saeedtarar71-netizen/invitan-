"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Loader2, Quote, Send } from "lucide-react";
import {
  fill,
  formatWishDate,
  localizeDigits,
  WISH_MAX,
  type Lang,
} from "@/lib/i18n";
import { EASE_OUT } from "@/lib/motion";
import type { WishItem } from "@/lib/types";
import { btnEmerald, fieldInput, fieldLabel } from "@/lib/ui-classes";
import { useI18n } from "../LanguageProvider";
import { CornerFlourish, GoldDivider } from "../Ornaments";
import { Reveal, SectionLabel } from "../ui";

type Status = "idle" | "sending";

export function WishesSection({ initialWishes }: { initialWishes: WishItem[] }) {
  const { t, lang } = useI18n();
  const [wishes, setWishes] = useState<WishItem[]>(initialWishes);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    const cleanName = name.trim().replace(/\s+/g, " ");
    const cleanMessage = message.trim();

    setNotice(null);
    if (cleanName.length < 2) {
      setError(t.wishes.errorName);
      return;
    }
    if (cleanMessage.length < 2) {
      setError(t.wishes.errorMessage);
      return;
    }

    setError(null);
    setStatus("sending");
    try {
      const response = await fetch("/api/wishes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: cleanName, message: cleanMessage }),
      });
      const data: { ok?: boolean; wish?: WishItem; error?: string } = await response
        .json()
        .catch(() => ({}));

      if (!response.ok || !data.ok || !data.wish) {
        setError(
          data.error === "name"
            ? t.wishes.errorName
            : data.error === "message"
              ? t.wishes.errorMessage
              : t.wishes.errorServer,
        );
        setStatus("idle");
        return;
      }

      const created = data.wish;
      setWishes((current) => [created, ...current]);
      setMessage("");
      setNotice(t.wishes.success);
    } catch {
      setError(t.wishes.errorServer);
    } finally {
      setStatus("idle");
    }
  };

  return (
    <section
      id="auguri"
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
      <CornerFlourish className="pointer-events-none absolute left-3 top-3 h-28 w-28 text-gold-600/30 sm:h-40 sm:w-40" />
      <CornerFlourish className="pointer-events-none absolute bottom-3 right-3 h-28 w-28 rotate-180 text-gold-600/30 sm:h-40 sm:w-40" />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col items-center text-center">
          <Reveal>
            <SectionLabel tone="onLight">{t.wishes.overline}</SectionLabel>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-5 font-display text-[clamp(1.9rem,4.8vw,3.4rem)] leading-tight text-jade-900">
              {t.wishes.title}
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-4 max-w-xl font-serif text-lg text-jade-800/75 sm:text-xl">
              {t.wishes.subtitle}
            </p>
          </Reveal>
          <Reveal delay={0.16} className="mt-6 w-56 sm:w-64">
            <GoldDivider className="w-full text-gold-600" />
          </Reveal>
        </div>

        <Reveal delay={0.18} className="mx-auto mt-10 w-full max-w-2xl">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="relative overflow-hidden rounded-[2rem] border border-gold-600/25 bg-white/60 p-6 shadow-card backdrop-blur-sm sm:p-8"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-2 rounded-[1.7rem] border border-gold-600/15"
            />
            <div className="relative grid gap-4 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
              <div>
                <label htmlFor="wish-name" className={fieldLabel}>
                  {t.wishes.nameLabel}
                </label>
                <input
                  id="wish-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  maxLength={60}
                  value={name}
                  onChange={(changeEvent) => setName(changeEvent.target.value)}
                  placeholder={t.wishes.namePlaceholder}
                  className={fieldInput}
                />
              </div>
              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <label htmlFor="wish-message" className={fieldLabel}>
                    {t.wishes.messageLabel}
                  </label>
                  <span className="shrink-0 font-serif text-xs text-jade-800/50">
                    {fill(t.wishes.counter, {
                      n: localizeDigits(message.length, lang as Lang),
                    })}
                  </span>
                </div>
                <textarea
                  id="wish-message"
                  name="message"
                  rows={2}
                  maxLength={WISH_MAX}
                  value={message}
                  onChange={(changeEvent) => setMessage(changeEvent.target.value)}
                  placeholder={t.wishes.messagePlaceholder}
                  className={`${fieldInput} resize-none`}
                />
              </div>
            </div>

            <div className="relative mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div aria-live="polite" className="min-h-6 flex-1">
                {error && (
                  <p role="alert" className="font-serif text-base leading-snug text-red-900">
                    {error}
                  </p>
                )}
                {notice && !error && (
                  <p className="font-serif text-base leading-snug text-jade-800/80">
                    {notice}
                  </p>
                )}
              </div>
              <button
                type="submit"
                disabled={status === "sending"}
                className={`${btnEmerald} shrink-0`}
              >
                {status === "sending" ? (
                  <>
                    <Loader2 size={15} aria-hidden="true" className="animate-spin" />
                    {t.wishes.submitting}
                  </>
                ) : (
                  <>
                    <Send size={15} aria-hidden="true" />
                    {t.wishes.submit}
                  </>
                )}
              </button>
            </div>
          </form>
        </Reveal>

        {wishes.length > 0 && (
          <div className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3">
            {wishes.map((wish) => (
              <motion.figure
                key={wish.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE_OUT }}
                className="mb-5 break-inside-avoid rounded-2xl border border-gold-600/25 bg-white/65 p-6 shadow-card backdrop-blur-sm"
              >
                <Quote size={18} aria-hidden="true" className="text-gold-600/45" />
                <blockquote className="mt-3 whitespace-pre-line font-serif text-[1.08rem] leading-relaxed text-jade-900/90">
                  {wish.message}
                </blockquote>
                <figcaption className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-gold-600/15 pt-3">
                  <span className="font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-700">
                    {wish.name}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-1 w-1 rotate-45 bg-gold-600/50"
                  />
                  <span className="font-serif text-sm text-jade-800/55">
                    {formatWishDate(wish.createdAt, lang)}
                  </span>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
