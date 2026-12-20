import { sql } from "drizzle-orm";
import { db } from "@/db";
import { rsvps } from "@/db/schema";
import type { RsvpStats } from "@/lib/types";

/** Aggregated, anonymous RSVP counters — safe to expose publicly. */
export async function getRsvpStats(): Promise<RsvpStats> {
  const [row] = await db
    .select({
      guests: sql<number>`coalesce(sum(case when ${rsvps.attending} then ${rsvps.guests} else 0 end), 0)::int`,
      replies: sql<number>`count(*)::int`,
    })
    .from(rsvps);

  return {
    guests: Number(row?.guests ?? 0),
    replies: Number(row?.replies ?? 0),
  };
}
