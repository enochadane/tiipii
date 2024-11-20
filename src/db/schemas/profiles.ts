import {
  pgTable,
  uuid,
  text,
  varchar,
  timestamp,
  uniqueIndex,
} from "drizzle-orm/pg-core";

export const profiles = pgTable(
  "profiles",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    cognitoUuid: uuid("cognito_uuid").notNull(),
    profilePhotoUrl: varchar("profile_photo_url", { length: 255 }),
    name: text("name"),
    email: varchar("email", { length: 255 }).notNull(),
    firstName: text("first_name"),
    lastName: text("last_name"),
    phone: varchar("phone", { length: 50 }),
    whatsapp: varchar("whatsapp", { length: 50 }),
    address: text("address"),
    biography: text("biography"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at")
      .defaultNow()
      .notNull()
      .$onUpdateFn(() => new Date()),
  },
  (table) => ({
    emailIndex: uniqueIndex("email_unique_idx").on(table.email),
  })
);
