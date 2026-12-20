import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { wishes, type WishRow } from "@/db/schema";
import { EVENT } from "@/lib/event";
import type { WishItem } from "@/lib/types";

export const dynamic = "force-dynamic";

function serialize(row: WishRow): WishItem {
  return {
    id: row.id,
    name: row.name,
    message: row.message,
    createdAt: row.createdAt.toISOString(),
  };
}

export async function GET() {
  try {
    const rows = await db
      .select()
      .from(wishes)
      .where(eq(wishes.published, true))
      .orderBy(desc(wishes.createdAt))
      .limit(60);
    return Response.json({ ok: true, wishes: rows.map(serialize) });
  } catch (error) {
    console.error("GET /api/wishes failed", error);
    return Response.json({ ok: false, error: "server" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ ok: false, error: "message" }, { status: 400 });
  }

  const body = (payload ?? {}) as Record<string, unknown>;
  const name = typeof body.name === "string" ? body.name.trim().replace(/\s+/g, " ") : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (name.length < 2 || name.length > EVENT.limits.wishNameMax) {
    return Response.json({ ok: false, error: "name" }, { status: 400 });
  }
  // The client counts UTF-16 units; 400 code points is the hard server cap.
  if (message.length < 2 || message.length > 400) {
    return Response.json({ ok: false, error: "message" }, { status: 400 });
  }

  try {
    const [row] = await db.insert(wishes).values({ name, message }).returning();
    return Response.json({ ok: true, wish: serialize(row) }, { status: 201 });
  } catch (error) {
    console.error("POST /api/wishes failed", error);
    return Response.json({ ok: false, error: "server" }, { status: 500 });
  }
}
