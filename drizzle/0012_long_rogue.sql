ALTER TABLE "properties" DROP CONSTRAINT "properties_user_id_profiles_id_fk";
--> statement-breakpoint
ALTER TABLE "estimations" ALTER COLUMN "min_price" SET DATA TYPE integer;--> statement-breakpoint
ALTER TABLE "estimations" ALTER COLUMN "max_price" SET DATA TYPE integer;--> statement-breakpoint
ALTER TABLE "estimations" ALTER COLUMN "average_price" SET DATA TYPE integer;--> statement-breakpoint
ALTER TABLE "listings" ALTER COLUMN "list_price" SET DATA TYPE integer;--> statement-breakpoint
ALTER TABLE "listings" ALTER COLUMN "original_price" SET DATA TYPE integer;--> statement-breakpoint
ALTER TABLE "listings" ALTER COLUMN "sold_price" SET DATA TYPE integer;--> statement-breakpoint
ALTER TABLE "listings" ALTER COLUMN "num_bathrooms" SET DATA TYPE integer;--> statement-breakpoint
ALTER TABLE "listings" ALTER COLUMN "num_bedrooms" SET DATA TYPE integer;--> statement-breakpoint
ALTER TABLE "listings" ALTER COLUMN "num_bathrooms_plus" SET DATA TYPE integer;--> statement-breakpoint
ALTER TABLE "listings" ALTER COLUMN "num_bedrooms_plus" SET DATA TYPE integer;--> statement-breakpoint
ALTER TABLE "listings" ALTER COLUMN "num_parking_spaces" SET DATA TYPE integer;--> statement-breakpoint
ALTER TABLE "listings" ALTER COLUMN "num_rooms_plus" SET DATA TYPE integer;--> statement-breakpoint
ALTER TABLE "listings" ALTER COLUMN "num_kitchens" SET DATA TYPE integer;--> statement-breakpoint
ALTER TABLE "listings" ALTER COLUMN "num_kitchens_plus" SET DATA TYPE integer;--> statement-breakpoint
ALTER TABLE "listings" ALTER COLUMN "num_driveway_spaces" SET DATA TYPE integer;--> statement-breakpoint
ALTER TABLE "listings" ALTER COLUMN "harvast_value" SET DATA TYPE integer;--> statement-breakpoint
ALTER TABLE "properties" ADD COLUMN "area" varchar(255);--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "properties" ADD CONSTRAINT "properties_user_id_profiles_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."profiles"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "updated_at_id_idx" ON "listings" USING btree ("updated_at","id");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "latitude_idx" ON "listings" USING btree ("latitude");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "longitude_idx" ON "listings" USING btree ("longitude");