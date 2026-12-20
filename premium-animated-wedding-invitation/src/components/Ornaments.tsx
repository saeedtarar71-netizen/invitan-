"use client";

import { useId } from "react";

/** Twelve-petal Mughal rosette medallion. */
export function Rosette({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="-100 -100 200 200"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <circle cx="0" cy="0" r="94" stroke="currentColor" strokeWidth="1" opacity="0.4" />
      <circle
        cx="0"
        cy="0"
        r="86"
        stroke="currentColor"
        strokeWidth="0.6"
        opacity="0.35"
        strokeDasharray="1.5 6"
      />
      {Array.from({ length: 12 }).map((_, index) => (
        <g key={index} transform={`rotate(${index * 30})`}>
          <path
            d="M0 -84C15 -70 15 -46 0 -30C-15 -46 -15 -70 0 -84Z"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.85"
          />
          <path
            d="M0 -68C7 -60 7 -52 0 -44C-7 -52 -7 -60 0 -68Z"
            fill="currentColor"
            opacity="0.32"
          />
        </g>
      ))}
      <circle cx="0" cy="0" r="27" stroke="currentColor" strokeWidth="1" />
      <circle cx="0" cy="0" r="19" stroke="currentColor" strokeWidth="0.6" opacity="0.6" />
      <circle cx="0" cy="0" r="5" fill="currentColor" />
      {Array.from({ length: 8 }).map((_, index) => (
        <circle
          key={index}
          cx={Math.cos((index * Math.PI) / 4) * 12}
          cy={Math.sin((index * Math.PI) / 4) * 12}
          r="1.6"
          fill="currentColor"
          opacity="0.7"
        />
      ))}
    </svg>
  );
}

/** Scrollwork drawn for a top-left corner; rotate it for the other corners. */
export function CornerFlourish({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 220" className={className} fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.1" strokeLinecap="round">
        <path d="M6 6C60 12 108 28 144 62C172 88 190 120 198 158" />
        <path d="M190 170C188 152 170 146 160 158C152 168 160 182 174 178C182 176 184 170 181 166" />
        <path d="M6 6C14 54 32 98 60 134C76 154 86 170 86 192" />
        <path d="M94 202C96 186 110 180 120 188C128 195 123 207 111 206C104 205 101 199 105 194" />
      </g>
      <g fill="currentColor" opacity="0.68">
        <g transform="translate(52 14) rotate(14)">
          <path d="M0 0C11 -8 26 -7 34 0C26 7 11 8 0 0Z" />
        </g>
        <g transform="translate(92 32) rotate(28)">
          <path d="M0 0C11 -8 26 -7 34 0C26 7 11 8 0 0Z" />
        </g>
        <g transform="translate(130 62) rotate(44)">
          <path d="M0 0C10 -7 24 -6 31 0C24 6 10 7 0 0Z" />
        </g>
        <g transform="translate(160 98) rotate(62)">
          <path d="M0 0C9 -6 21 -6 28 0C21 6 9 6 0 0Z" />
        </g>
        <g transform="translate(18 56) rotate(104)">
          <path d="M0 0C11 -8 26 -7 34 0C26 7 11 8 0 0Z" />
        </g>
        <g transform="translate(38 100) rotate(118)">
          <path d="M0 0C10 -7 24 -6 31 0C24 6 10 7 0 0Z" />
        </g>
        <g transform="translate(62 138) rotate(132)">
          <path d="M0 0C9 -6 21 -6 28 0C21 6 9 6 0 0Z" />
        </g>
      </g>
      <g fill="currentColor">
        <circle cx="36" cy="8" r="2" />
        <circle cx="8" cy="36" r="2" />
        <circle cx="178" cy="120" r="2.2" />
        <circle cx="120" cy="182" r="2.2" />
      </g>
    </svg>
  );
}

/** Horizontal divider with a diamond + leaf motif in the middle. */
export function GoldDivider({ className = "" }: { className?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");

  return (
    <svg viewBox="0 0 420 48" className={className} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`gdl${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="currentColor" stopOpacity="0" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id={`gdr${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="currentColor" stopOpacity="0.9" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M0 24H132" stroke={`url(#gdl${uid})`} strokeWidth="1" />
      <path d="M288 24H420" stroke={`url(#gdr${uid})`} strokeWidth="1" />
      <g transform="translate(210 24)" stroke="currentColor" strokeWidth="1.1">
        <path d="M0 -15L13 0L0 15L-13 0Z" />
        <path d="M0 -7L6 0L0 7L-6 0Z" fill="currentColor" stroke="none" opacity="0.5" />
        <circle cx="-28" cy="0" r="2.4" fill="currentColor" stroke="none" />
        <circle cx="28" cy="0" r="2.4" fill="currentColor" stroke="none" />
        <path
          d="M-44 0C-52 -7 -64 -7 -72 0C-64 7 -52 7 -44 0Z"
          fill="currentColor"
          stroke="none"
          opacity="0.4"
        />
        <path
          d="M44 0C52 -7 64 -7 72 0C64 7 52 7 44 0Z"
          fill="currentColor"
          stroke="none"
          opacity="0.4"
        />
      </g>
    </svg>
  );
}

/** Mughal keyhole-arch outline used as a delicate frame behind content. */
export function ArchOutline({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 560"
      preserveAspectRatio="none"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M14 548V236C14 150 70 92 132 62C170 44 196 26 200 6C204 26 230 44 268 62C330 92 386 150 386 236V548"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M32 548V242C32 164 84 110 142 82C178 64 204 46 200 24C196 46 222 64 258 82C316 110 368 164 368 242V548"
        stroke="currentColor"
        strokeWidth="0.6"
        opacity="0.55"
      />
    </svg>
  );
}
