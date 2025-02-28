ALTER TABLE "properties" ADD COLUMN "estimated_at" timestamp;--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "estimated_at_idx" ON "properties" USING btree ("estimated_at");