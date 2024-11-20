import { sql } from "drizzle-orm";
import {
  uuid,
  numeric,
  timestamp,
  text,
  index,
  pgTable,
} from "drizzle-orm/pg-core";
import { properties } from "@/db/schemas/properties";

export const estimations = pgTable(
  "estimations",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    propertyId: uuid("property_id").references(() => properties.id),
    minSoldPrice: numeric("min_price"),
    maxSoldPrice: numeric("max_price"),
    averageSoldPrice: numeric("average_price"),
    listings: text("listings")
      .array()
      .notNull()
      .default(sql`'{}'::text[]`),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at")
      .defaultNow()
      .notNull()
      .$onUpdateFn(() => new Date()),
  },
  (table) => ({
    propertyIdIndex: index("property_id_idx").on(table.propertyId),
  })
);
