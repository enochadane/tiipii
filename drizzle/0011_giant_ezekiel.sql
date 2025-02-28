CREATE TABLE IF NOT EXISTS "market_stats" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"month" varchar(7) NOT NULL,
	"total_gross_sales" numeric NOT NULL,
	"total_number_of_sales" integer NOT NULL,
	"average_sales" numeric NOT NULL,
	"fluctuation" numeric,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "estimations" ADD COLUMN "changes_from_last_month" numeric;--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "month_idx" ON "market_stats" USING btree ("month");