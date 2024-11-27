ALTER TABLE "listings" ALTER COLUMN "num_fireplaces" SET DATA TYPE boolean;--> statement-breakpoint
ALTER TABLE "listings" ADD COLUMN "harvast_value" numeric(12, 2);