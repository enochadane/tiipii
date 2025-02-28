DROP INDEX IF EXISTS "latitude_idx";--> statement-breakpoint
DROP INDEX IF EXISTS "longitude_idx";--> statement-breakpoint
DROP INDEX IF EXISTS "latitude_longitude_idx";--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "lower_last_status_idx" ON "listings" USING btree (LOWER("last_status"));--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "lower_type_idx" ON "listings" USING btree (LOWER("type"));--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "lower_city_idx" ON "listings" USING btree (LOWER("city"));--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "lower_area_idx" ON "listings" USING btree (LOWER("area"));--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "lower_neighborhood_idx" ON "listings" USING btree (LOWER("neighborhood"));--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "lower_property_type_idx" ON "listings" USING btree (LOWER("property_type"));--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "active_listing_null_idx" ON "listings" USING btree ("active_listing_id") WHERE "listings"."active_listing_id" IS NULL;--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "created_at_idx" ON "listings" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "updated_at_idx" ON "listings" USING btree ("updated_at");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "normalized_street_number_idx" ON "listings" USING btree (LOWER(TRIM("street_number")));--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "normalized_zip_idx" ON "listings" USING btree (LOWER(TRIM("zip")));--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "normalized_unit_number_idx" ON "listings" USING btree (LOWER(TRIM("unit_number")));