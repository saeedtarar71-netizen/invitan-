import { db } from "@/db";
import { rsvps } from "@/db/schema";
import { EVENT } from "@/lib/event";
import { getRsvpStats } from "@/lib/stats";
import type { RsvpStats } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const stats = await getRsvpStats();
    return Response.json({ ok: true, stats });
  } catch (error) {
    console.error("GET /api/rsvp failed", error);
    return Response.json({ ok: false, error: "server" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ ok: false, error: "name" }, { status: 400 });
  }

  const body = (payload ?? {}) as Record<string, unknown>;
  const name = typeof body.name === "string" ? body.name.trim().replace(/\s+/g, " ") : "";
  const contact = typeof body.contact === "string" ? body.contact.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const attending = body.attending === true;
  const requestedGuests =
    typeof body.guests === "number" ? body.guests : Number(body.guests);

  if (name.length < 2 || name.length > EVENT.limits.rsvpNameMax) {
    return Response.json({ ok: false, error: "name" }, { status: 400 });
  }
  if (contact.length > EVENT.limits.contactMax) {
    return Response.json({ ok: false, error: "contact" }, { status: 400 });
  }
  if (message.length > EVENT.limits.rsvpMessageMax) {
    return Response.json({ ok: false, error: "message" }, { status: 400 });
  }

  let guests = 0;
  if (attending) {
    if (
      !Number.isInteger(requestedGuests) ||
      requestedGuests < 1 ||
      requestedGuests > EVENT.limits.maxGuests
    ) {
      return Response.json({ ok: false, error: "guests" }, { status: 400 });
    }
    guests = requestedGuests;
  }

  try {
    await db.insert(rsvps).values({
      name,
      contact: contact.length > 0 ? contact : null,
      attending,
      guests,
      message: message.length > 0 ? message : null,
    });

    const stats: RsvpStats = await getRsvpStats();
    return Response.json({ ok: true, stats }, { status: 201 });
  } catch (error) {
    console.error("POST /api/rsvp failed", error);
    return Response.json({ ok: false, error: "server" }, { status: 500 });
  }
}
