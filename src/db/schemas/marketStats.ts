import {
  index,
  integer,
  numeric,
  pgTable,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";

export const marketStats = pgTable(
  "market_stats",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    month: varchar("month", { length: 7 }).notNull(),
    totalGrossSales: numeric("total_gross_sales").notNull(),
    totalNumberOfSales: integer("total_number_of_sales").notNull(),
    averageSales: numeric("average_sales").notNull(),
    fluctuation: numeric("fluctuation"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at")
      .defaultNow()
      .notNull()
      .$onUpdateFn(() => new Date()),
  },
  (table) => ({
    monthIdx: index("month_idx").on(table.month),
  })
);
