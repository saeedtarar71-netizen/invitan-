"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Loader2, Minus, Plus, Send, Users, X } from "lucide-react";
import { EVENT } from "@/lib/event";
import { fill, localizeDigits } from "@/lib/i18n";
import { EASE_OUT } from "@/lib/motion";
import type { RsvpStats } from "@/lib/types";
import { btnGold, fieldInput, fieldLabel } from "@/lib/ui-classes";
import { useI18n } from "../LanguageProvider";
import { CornerFlourish, GoldDivider } from "../Ornaments";
import { Reveal, SectionLabel } from "../ui";

type Status = "idle" | "sending" | "success";

export function RsvpSection({ initialStats }: { initialStats: RsvpStats }) {
  const { t, lang } = useI18n();
  const maxGuests = EVENT.limits.maxGuests;

  const [stats, setStats] = useState<RsvpStats>(initialStats);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [attending, setAttending] = useState(true);
  const [guests, setGuests] = useState(1);
  const [message, setMessage] = useState("");
  const [trap, setTrap] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ name: string; attending: boolean } | null>(
    null,
  );

  // Refresh the public counters (e.g. when a reply came from another tab).
  useEffect(() => {
    let cancelled = false;
    fetch("/api/rsvp", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : null))
      .then((data: { ok?: boolean; stats?: RsvpStats } | null) => {
        if (!cancelled && data?.ok && data.stats) setStats(data.stats);
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, []);

  const resetForm = () => {
    setName("");
    setContact("");
    setAttending(true);
    setGuests(1);
    setMessage("");
    setError(null);
    setResult(null);
    setStatus("idle");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    const cleanName = name.trim().replace(/\s+/g, " ");
    const cleanMessage = message.trim().slice(0, EVENT.limits.rsvpMessageMax);

    if (cleanName.length < 2) {
      setError(t.rsvp.errorName);
      return;
    }
    if (attending && (guests < 1 || guests > maxGuests)) {
      setError(t.rsvp.errorGuests);
      return;
    }

    setError(null);

    // Honeypot: quietly accept without storing anything.
    if (trap) {
      setResult({ name: cleanName, attending });
      setStatus("success");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: cleanName,
          contact: contact.trim(),
          attending,
          guests: attending ? guests : 0,
          message: cleanMessage,
        }),
      });
      const data: { ok?: boolean; error?: string; stats?: RsvpStats } =
        await response.json().catch(() => ({}));

      if (!response.ok || !data.ok) {
        setError(
          data.error === "name"
            ? t.rsvp.errorName
            : data.error === "guests"
              ? t.rsvp.errorGuests
              : t.rsvp.errorServer,
        );
        setStatus("idle");
        return;
      }

      if (data.stats) setStats(data.stats);
      setResult({ name: cleanName, attending });
      setStatus("success");
    } catch {
      setError(t.rsvp.errorServer);
      setStatus("idle");
    }
  };

  return (
    <section
      id="rsvp"
      className="relative scroll-mt-24 overflow-hidden bg-jade-900 py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(100%_80%_at_50%_0%,rgba(25,102,78,0.5)_0%,rgba(6,31,24,0)_60%)]"
      />
      <div aria-hidden="true" className="arabesque absolute inset-0 opacity-30" />

      <CornerFlourish className="pointer-events-none absolute right-3 top-3 h-28 w-28 rotate-90 text-gold-400/30 sm:h-40 sm:w-40" />
      <CornerFlourish className="pointer-events-none absolute bottom-3 left-3 h-28 w-28 -rotate-90 text-gold-400/30 sm:h-40 sm:w-40" />

      <div className="relative mx-auto grid max-w-6xl items-start gap-10 px-6 sm:px-8 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
        <Reveal>
          <div className="text-center lg:text-start">
            <SectionLabel tone="onDark">{t.rsvp.overline}</SectionLabel>
            <h2 className="mt-5 font-display text-[clamp(2rem,5vw,3.6rem)] leading-tight text-ivory">
              {t.rsvp.title}
            </h2>
            <GoldDivider className="mx-auto mt-6 w-56 text-gold-400/80 sm:w-64 lg:mx-0" />
            <p className="mx-auto mt-6 max-w-xl font-serif text-lg leading-relaxed text-ivory/70 sm:text-xl lg:mx-0">
              {t.rsvp.text}
            </p>

            <div className="mt-8 flex flex-col items-center gap-3.5 lg:items-start">
              <p className="inline-flex items-center justify-center rounded-full border border-gold-400/35 bg-jade-950/40 px-5 py-2.5 text-center font-display text-[11px] uppercase tracking-[0.18em] text-gold-200/90 sm:text-xs">
                {t.rsvp.deadline}
              </p>
              <p className="inline-flex items-center gap-2 font-serif text-base text-gold-200/80 sm:text-lg">
                <Users size={16} aria-hidden="true" className="shrink-0 text-gold-300" />
                {stats.guests > 0
                  ? fill(t.rsvp.stats, { n: localizeDigits(stats.guests, lang) })
                  : t.rsvp.statsZero}
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative overflow-hidden rounded-[2rem] border border-gold-400/40 bg-ivory p-6 text-jade-900 shadow-luxe sm:p-9">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-2 rounded-[1.7rem] border border-gold-600/20"
            />
            <CornerFlourish className="pointer-events-none absolute left-2 top-2 h-20 w-20 text-gold-600/35 sm:h-24 sm:w-24" />
            <CornerFlourish className="pointer-events-none absolute right-2 top-2 h-20 w-20 rotate-90 text-gold-600/35 sm:h-24 sm:w-24" />

            <div className="relative">
              <AnimatePresence mode="wait" initial={false}>
                {result && status === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.5, ease: EASE_OUT }}
                    className="flex flex-col items-center py-6 text-center sm:py-10"
                  >
                    <span className="grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-gold-200 via-gold-400 to-gold-600 text-jade-950 shadow-[0_18px_40px_-18px_rgba(157,122,68,0.9)]">
                      <Check size={28} aria-hidden="true" />
                    </span>
                    <h3 className="mt-6 font-display text-2xl leading-snug text-jade-900 sm:text-3xl">
                      {fill(t.rsvp.successTitle, { name: result.name })}
                    </h3>
                    <p className="mt-4 max-w-md font-serif text-lg leading-relaxed text-jade-800/75">
                      {result.attending ? t.rsvp.successYes : t.rsvp.successNo}
                    </p>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="mt-8 inline-flex items-center gap-2 rounded-full border border-gold-600/35 px-5 py-3 font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-jade-800 transition-all duration-300 hover:border-gold-600/70 hover:bg-gold-400/10 sm:text-xs"
                    >
                      {t.rsvp.successAgain}
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    noValidate
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="space-y-5"
                  >
                    {/* Honeypot: invisible to guests, irresistible to bots. */}
                    <input
                      type="text"
                      name="company"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      value={trap}
                      onChange={(changeEvent) => setTrap(changeEvent.target.value)}
                      className="pointer-events-none absolute -left-[9999px] top-auto h-px w-px opacity-0"
                    />

                    <div>
                      <label htmlFor="rsvp-name" className={fieldLabel}>
                        {t.rsvp.nameLabel}
                      </label>
                      <input
                        id="rsvp-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        maxLength={EVENT.limits.rsvpNameMax}
                        value={name}
                        onChange={(changeEvent) => setName(changeEvent.target.value)}
                        placeholder={t.rsvp.namePlaceholder}
                        className={fieldInput}
                      />
                    </div>

                    <div>
                      <label htmlFor="rsvp-contact" className={fieldLabel}>
                        {t.rsvp.contactLabel}
                      </label>
                      <input
                        id="rsvp-contact"
                        name="contact"
                        type="text"
                        autoComplete="tel"
                        maxLength={EVENT.limits.contactMax}
                        value={contact}
                        onChange={(changeEvent) => setContact(changeEvent.target.value)}
                        placeholder={t.rsvp.contactPlaceholder}
                        className={fieldInput}
                      />
                    </div>

                    <div>
                      <p className={fieldLabel}>{t.rsvp.attendingLabel}</p>
                      <div
                        role="group"
                        aria-label={t.rsvp.attendingLabel}
                        className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
                      >
                        <button
                          type="button"
                          onClick={() => setAttending(true)}
                          aria-pressed={attending}
                          className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-center font-display text-[11px] font-semibold uppercase tracking-[0.12em] transition-all duration-300 sm:text-xs ${
                            attending
                              ? "border-gold-600/70 bg-gradient-to-br from-gold-200 via-gold-400 to-gold-600 text-jade-950 shadow-[0_14px_34px_-18px_rgba(157,122,68,0.9)]"
                              : "border-gold-600/25 bg-white/50 text-jade-800/75 hover:border-gold-600/50"
                          }`}
                        >
                          <Check
                            size={14}
                            aria-hidden="true"
                            className={attending ? "opacity-100" : "opacity-40"}
                          />
                          {t.rsvp.yes}
                        </button>
                        <button
                          type="button"
                          onClick={() => setAttending(false)}
                          aria-pressed={!attending}
                          className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-center font-display text-[11px] font-semibold uppercase tracking-[0.12em] transition-all duration-300 sm:text-xs ${
                            !attending
                              ? "border-gold-600/70 bg-gradient-to-br from-gold-200 via-gold-400 to-gold-600 text-jade-950 shadow-[0_14px_34px_-18px_rgba(157,122,68,0.9)]"
                              : "border-gold-600/25 bg-white/50 text-jade-800/75 hover:border-gold-600/50"
                          }`}
                        >
                          <X
                            size={14}
                            aria-hidden="true"
                            className={!attending ? "opacity-100" : "opacity-40"}
                          />
                          {t.rsvp.no}
                        </button>
                      </div>
                    </div>

                    <AnimatePresence initial={false}>
                      {attending && (
                        <motion.div
                          key="guests"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.35, ease: EASE_OUT }}
                          className="overflow-hidden"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-gold-600/25 bg-white/50 px-4 py-3">
                            <div>
                              <p className="font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-jade-800/75">
                                {t.rsvp.guestsLabel}
                              </p>
                              <p className="mt-1 font-serif text-sm text-jade-800/60">
                                {t.rsvp.guestsHint}
                              </p>
                            </div>
                            <div
                              role="group"
                              aria-label={t.rsvp.guestsLabel}
                              className="flex items-center gap-3"
                            >
                              <button
                                type="button"
                                onClick={() =>
                                  setGuests((current) => Math.max(1, current - 1))
                                }
                                disabled={guests <= 1}
                                aria-label={`${t.rsvp.guestsLabel} −`}
                                className="grid h-11 w-11 place-items-center rounded-full border border-gold-600/30 text-jade-800 transition hover:border-gold-600/60 hover:bg-gold-400/10 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-gold-600/30 disabled:hover:bg-transparent"
                              >
                                <Minus size={16} aria-hidden="true" />
                              </button>
                              <span
                                aria-live="polite"
                                className="grid h-11 w-14 place-items-center rounded-lg bg-jade-900 font-display text-lg text-gold-100"
                              >
                                {localizeDigits(guests, lang)}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  setGuests((current) => Math.min(maxGuests, current + 1))
                                }
                                disabled={guests >= maxGuests}
                                aria-label={`${t.rsvp.guestsLabel} +`}
                                className="grid h-11 w-11 place-items-center rounded-full border border-gold-600/30 text-jade-800 transition hover:border-gold-600/60 hover:bg-gold-400/10 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-gold-600/30 disabled:hover:bg-transparent"
                              >
                                <Plus size={16} aria-hidden="true" />
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div>
                      <label htmlFor="rsvp-message" className={fieldLabel}>
                        {t.rsvp.messageLabel}
                      </label>
                      <textarea
                        id="rsvp-message"
                        name="message"
                        rows={3}
                        maxLength={EVENT.limits.rsvpMessageMax}
                        value={message}
                        onChange={(changeEvent) => setMessage(changeEvent.target.value)}
                        placeholder={t.rsvp.messagePlaceholder}
                        className={`${fieldInput} resize-none`}
                      />
                    </div>

                    {error && (
                      <p
                        role="alert"
                        className="rounded-xl border border-red-900/20 bg-red-50 px-4 py-3 font-serif text-base leading-snug text-red-900"
                      >
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className={`${btnGold} w-full`}
                    >
                      {status === "sending" ? (
                        <>
                          <Loader2 size={15} aria-hidden="true" className="animate-spin" />
                          {t.rsvp.submitting}
                        </>
                      ) : (
                        <>
                          <Send size={15} aria-hidden="true" />
                          {t.rsvp.submit}
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
