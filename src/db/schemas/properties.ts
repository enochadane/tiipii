import {
  pgTable,
  uuid,
  numeric,
  varchar,
  integer,
  timestamp,
  index,
} from "drizzle-orm/pg-core";
import { profiles } from "@/db/schemas/profiles";

export const properties = pgTable(
  "properties",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id").references(() => profiles.id),
    lat: numeric("lat").notNull(),
    lng: numeric("lng").notNull(),
    city: varchar("city", { length: 255 }).notNull(),
    sqft: varchar("sqft", { length: 255 }).notNull(),
    propertyType: varchar("property_type", { length: 255 }).notNull(),
    propertyStyle: varchar("property_style", { length: 255 }).notNull(),
    propertySize: integer("property_size"),
    lotWidth: numeric("lot_width"),
    lotDepth: numeric("lot_depth"),
    livingBeds: integer("living_beds"),
    livingBaths: integer("living_baths"),
    basementBeds: integer("basement_beds"),
    basementBath: integer("basement_bath"),
    swimmingPool: varchar("swimming_pool", { length: 255 }),
    createdAt: timestamp("created_at").defaultNow(),
    updatedAt: timestamp("updated_at")
      .defaultNow()
      .$onUpdateFn(() => new Date()),
  },
  (table) => ({
    userIdIndex: index("user_id_idx").on(table.userId),
  })
);
