CREATE TABLE IF NOT EXISTS "off_market_sales" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"harvast_user_id" uuid NOT NULL,
	"region" varchar(255),
	"city" varchar(255),
	"price" integer NOT NULL,
	"options" jsonb NOT NULL,
	"listings_count_paid_for" integer,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now() NOT NULL
);
