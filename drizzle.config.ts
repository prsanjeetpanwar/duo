import 'dotenv/config';
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql", // In newer versions, 'driver' is replaced/augmented by 'dialect'
  dbCredentials: {
    url: process.env.DATABASE_URL!, // Changed from connectionString to url
  },
});
