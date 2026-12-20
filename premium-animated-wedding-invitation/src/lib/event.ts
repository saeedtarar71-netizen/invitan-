/**
 * Single source of truth for the celebration.
 * Change the date, time or venue here and the whole invitation follows.
 */
export const EVENT = {
  groom: { latin: "Saeed", arabic: "سعيد" },
  bride: { latin: "Sana", arabic: "سناء" },

  /** 30 January 2027, 14:00 — Central European Time (UTC+1). */
  startIso: "2027-01-30T14:00:00+01:00",
  startUtcMs: Date.UTC(2027, 0, 30, 13, 0, 0),
  timeZone: "Europe/Rome",

  venue: {
    name: "Riad Dada",
    /** Canonical place label, reused by the calendar export. */
    place: "Riad Dada, Italia",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Riad+Dada+Italia",
  },

  limits: {
    rsvpNameMax: 80,
    contactMax: 120,
    rsvpMessageMax: 300,
    wishNameMax: 60,
    wishMax: 320,
    maxGuests: 6,
  },
} as const;

const calendarText = "Saeed & Sana — Fidanzamento / Engagement";
const calendarDetails = `Vi aspettiamo per celebrare il fidanzamento di Saeed e Sana. Apertura delle porte alle 14:00 — ${EVENT.venue.place}.`;
const calendarLocation = EVENT.venue.place;

/** "Add to Google Calendar" link. The event runs 14:00 → 19:00 local time (UTC+1). */
export const CALENDAR_URL =
  "https://calendar.google.com/calendar/render?action=TEMPLATE" +
  `&text=${encodeURIComponent(calendarText)}` +
  "&dates=20270130T130000Z/20270130T180000Z" +
  `&details=${encodeURIComponent(calendarDetails)}` +
  `&location=${encodeURIComponent(calendarLocation)}`;
