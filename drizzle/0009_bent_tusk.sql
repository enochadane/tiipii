ALTER TABLE "estimations" DROP CONSTRAINT "estimations_property_id_properties_id_fk";
--> statement-breakpoint
ALTER TABLE "estimations" ALTER COLUMN "property_id" SET NOT NULL;--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "estimations" ADD CONSTRAINT "estimations_property_id_properties_id_fk" FOREIGN KEY ("property_id") REFERENCES "public"."properties"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
