import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";

export function neonDBConnectionFactory() {
  const sql = neon(process.env.NEXT_PUBLIC_DATABASE_URL!);
  const db = drizzle(sql);

  return { db };
}
