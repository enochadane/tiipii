import {
  integer,
  pgTable,
  timestamp,
  uuid,
  varchar,
  jsonb,
} from "drizzle-orm/pg-core";

export const offMarketSales = pgTable("off_market_sales", {
  id: uuid("id").defaultRandom().primaryKey(),
  harvastUserId: uuid("harvast_user_id").notNull(),
  region: varchar("region", { length: 255 }),
  city: varchar("city", { length: 255 }),
  price: integer("price").notNull(),
  options: jsonb("options").notNull(),
  listingsCountPaidFor: integer("listings_count_paid_for"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at")
    .defaultNow()
    .notNull()
    .$onUpdateFn(() => new Date()),
});
