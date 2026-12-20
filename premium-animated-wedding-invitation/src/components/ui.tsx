"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import type { ReactNode } from "react";
import { EASE_OUT } from "@/lib/motion";
import { useI18n } from "./LanguageProvider";

/** Fade + rise on scroll. */
export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 28,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}

const PARTICLES = [
  { left: "7%", top: "62%", size: 6, duration: 11, delay: 0 },
  { left: "14%", top: "38%", size: 4, duration: 9, delay: 1.5 },
  { left: "22%", top: "78%", size: 5, duration: 13, delay: 3 },
  { left: "31%", top: "24%", size: 3, duration: 10, delay: 0.8 },
  { left: "38%", top: "68%", size: 7, duration: 15, delay: 4.2 },
  { left: "46%", top: "46%", size: 4, duration: 12, delay: 2.1 },
  { left: "54%", top: "82%", size: 5, duration: 10, delay: 5 },
  { left: "61%", top: "30%", size: 6, duration: 14, delay: 1.2 },
  { left: "68%", top: "58%", size: 4, duration: 11, delay: 3.6 },
  { left: "75%", top: "20%", size: 3, duration: 9, delay: 0.4 },
  { left: "82%", top: "72%", size: 6, duration: 13, delay: 2.8 },
  { left: "89%", top: "44%", size: 4, duration: 12, delay: 4.6 },
  { left: "94%", top: "64%", size: 5, duration: 10, delay: 1.9 },
  { left: "27%", top: "52%", size: 3, duration: 14, delay: 5.4 },
  { left: "58%", top: "16%", size: 4, duration: 12, delay: 3.2 },
  { left: "12%", top: "88%", size: 5, duration: 15, delay: 6 },
];

/** Slow, weightless gold dust. Positions are deterministic to keep SSR stable. */
export function GoldParticles({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {PARTICLES.map((particle, index) => (
        <span
          key={index}
          className="anim-drift absolute rounded-full"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
            background:
              "radial-gradient(circle, #fdf6e6 0%, rgba(210,178,124,0.65) 45%, rgba(210,178,124,0) 72%)",
            animationDuration: `${particle.duration}s`,
            animationDelay: `${particle.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

/** Small caps label with hairlines, used above section titles. */
export function SectionLabel({
  children,
  tone = "onDark",
  className = "",
}: {
  children: ReactNode;
  tone?: "onDark" | "onLight";
  className?: string;
}) {
  const line = tone === "onDark" ? "bg-gold-400/55" : "bg-gold-600/45";
  const text = tone === "onDark" ? "text-gold-300" : "text-gold-700";

  return (
    <p
      className={`inline-flex items-center justify-center gap-3 font-display text-xs uppercase tracking-[0.34em] sm:text-[13px] ${text} ${className}`}
    >
      <span aria-hidden="true" className={`h-px w-7 sm:w-10 ${line}`} />
      <span>{children}</span>
      <span aria-hidden="true" className={`h-px w-7 sm:w-10 ${line}`} />
    </p>
  );
}

/** Thin champagne progress bar pinned to the top of the page. */
export function ScrollProgress() {
  const { isRtl } = useI18n();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[70] h-[2px] bg-gradient-to-r from-gold-600 via-gold-200 to-gold-600"
      style={{ scaleX, transformOrigin: isRtl ? "right center" : "left center" }}
    />
  );
}
