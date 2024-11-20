CREATE TABLE IF NOT EXISTS "estimations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"property_id" uuid,
	"min_price" numeric,
	"max_price" numeric,
	"average_price" numeric,
	"listings" text[] DEFAULT '{}'::text[] NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "profiles" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"cognito_uuid" uuid NOT NULL,
	"profile_photo_url" varchar(255),
	"name" text,
	"email" varchar(255) NOT NULL,
	"first_name" text,
	"last_name" text,
	"phone" varchar(50),
	"whatsapp" varchar(50),
	"address" text,
	"biography" text,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "properties" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid,
	"lat" numeric NOT NULL,
	"lng" numeric NOT NULL,
	"city" varchar(255) NOT NULL,
	"sqft" varchar(255) NOT NULL,
	"property_type" varchar(255) NOT NULL,
	"property_style" varchar(255) NOT NULL,
	"property_size" integer,
	"lot_width" numeric,
	"lot_depth" numeric,
	"living_beds" integer,
	"living_baths" integer,
	"basement_beds" integer,
	"basement_bath" integer,
	"swimming_pool" varchar(255),
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "estimations" ADD CONSTRAINT "estimations_property_id_properties_id_fk" FOREIGN KEY ("property_id") REFERENCES "public"."properties"("id") ON DELETE no action ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "properties" ADD CONSTRAINT "properties_user_id_profiles_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."profiles"("id") ON DELETE no action ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "property_id_idx" ON "estimations" USING btree ("property_id");--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "email_unique_idx" ON "profiles" USING btree ("email");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "user_id_idx" ON "properties" USING btree ("user_id");