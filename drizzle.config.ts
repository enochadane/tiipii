import "dotenv/config";
import { defineConfig } from "drizzle-kit";

const isTest = process.env.NODE_ENV === "test" ? true : false;
console.log("environment test : ", isTest);

export default defineConfig({
  out: "./drizzle",
  schema: "./src/db/schemas/*",
  dialect: "postgresql",
  dbCredentials: {
    url: isTest ? process.env.DATABASE_URL_TEST! : process.env.DATABASE_URL!,
  },
});
