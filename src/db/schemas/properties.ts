import {
  pgTable,
  uuid,
  numeric,
  varchar,
  integer,
  timestamp,
  index,
  boolean,
  text,
} from "drizzle-orm/pg-core";
import { profiles } from "@/db/schemas/profiles";
import { relations } from "drizzle-orm";
import { estimations } from "./estimations";

export const properties = pgTable(
  "properties",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id").references(() => profiles.id, {
      onDelete: "cascade",
    }),
    lat: numeric("lat").notNull(),
    lng: numeric("lng").notNull(),
    city: varchar("city", { length: 255 }).notNull(),
    area: varchar("area", { length: 255 }),
    fullAddress: text("full_address"),
    sqft: varchar("sqft", { length: 255 }).notNull(),
    propertyType: varchar("property_type", { length: 255 }).notNull(),
    style: varchar("style", { length: 255 }).notNull(),
    lotWidth: numeric("lot_width"),
    lotDepth: numeric("lot_depth"),
    numBedrooms: integer("num_bedrooms"),
    numBathrooms: integer("num_bathrooms"),
    basementFinished: boolean("basement_finished"),
    numBedroomsPlus: integer("num_bedrooms_plus"),
    numBathroomsPlus: integer("num_bathrooms_plus"),
    yearBuilt: numeric("year_built"),
    swimmingPool: boolean("swimming_pool").default(false),
    ravineLot: boolean("ravine_lot").default(false),
    estimatedAt: timestamp("estimated_at"),
    createdAt: timestamp("created_at").defaultNow(),
    updatedAt: timestamp("updated_at")
      .defaultNow()
      .$onUpdateFn(() => new Date()),
  },
  (table) => ({
    userIdIndex: index("user_id_idx").on(table.userId),
    estimatedAt: index("estimated_at_idx").on(table.estimatedAt),
  })
);

export const propertiesRelations = relations(properties, ({ many }) => ({
  estimations: many(estimations),
}));
