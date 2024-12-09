CREATE INDEX IF NOT EXISTS "latitude_idx" ON "listings" USING btree ("latitude");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "longitude_idx" ON "listings" USING btree ("longitude");