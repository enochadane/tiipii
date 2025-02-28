import { relations, sql } from "drizzle-orm";
import {
  uuid,
  numeric,
  timestamp,
  text,
  index,
  integer,
  pgTable,
} from "drizzle-orm/pg-core";
import { properties } from "@/db/schemas/properties";

export const estimations = pgTable(
  "estimations",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    propertyId: uuid("property_id")
      .references(() => properties.id, {
        onDelete: "cascade",
      })
      .notNull(),
    minPrice: integer("min_price"),
    maxPrice: integer("max_price"),
    averagePrice: integer("average_price"),
    listings: text("listings")
      .array()
      .notNull()
      .default(sql`'{}'::text[]`),
    changesFromLastMonth: numeric("changes_from_last_month"),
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

export const estimationsRelations = relations(estimations, ({ one }) => ({
  property: one(properties, {
    fields: [estimations.propertyId],
    references: [properties.id],
  }),
}));
