ALTER TABLE "properties" RENAME COLUMN "property_style" TO "style";--> statement-breakpoint
ALTER TABLE "properties" RENAME COLUMN "living_beds" TO "num_bedrooms";--> statement-breakpoint
ALTER TABLE "properties" RENAME COLUMN "living_baths" TO "num_bathrooms";--> statement-breakpoint
ALTER TABLE "properties" RENAME COLUMN "basement_beds" TO "num_bedrooms_plus";--> statement-breakpoint
ALTER TABLE "properties" RENAME COLUMN "basement_bath" TO "num_bathrooms_plus";--> statement-breakpoint
ALTER TABLE "properties" ALTER COLUMN "swimming_pool" SET DATA TYPE boolean;--> statement-breakpoint
ALTER TABLE "properties" ALTER COLUMN "swimming_pool" SET DEFAULT false;--> statement-breakpoint
ALTER TABLE "properties" ADD COLUMN "year_built" numeric;--> statement-breakpoint
ALTER TABLE "properties" ADD COLUMN "ravine_lot" boolean DEFAULT false;--> statement-breakpoint
ALTER TABLE "properties" DROP COLUMN IF EXISTS "property_size";