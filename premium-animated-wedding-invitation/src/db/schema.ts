import {
  boolean,
  integer,
  pgTable,
  serial,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";

/** Guest replies to the engagement invitation. */
export const rsvps = pgTable("rsvps", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 80 }).notNull(),
  contact: varchar("contact", { length: 120 }),
  attending: boolean("attending").notNull().default(true),
  guests: integer("guests").notNull().default(1),
  message: varchar("message", { length: 300 }),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

/** Messages left in the guests' wish book. */
export const wishes = pgTable("wishes", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 60 }).notNull(),
  message: varchar("message", { length: 400 }).notNull(),
  published: boolean("published").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export type RsvpRow = typeof rsvps.$inferSelect;
export type WishRow = typeof wishes.$inferSelect;
