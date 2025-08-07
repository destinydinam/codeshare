import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { files } from "./schema";

// Database connection configuration
// Uses environment variables for connection details
const connectionString = process.env.DATABASE_URL!;

// Create postgres client
const client = postgres(connectionString);

// Create drizzle database instance
export const db = drizzle(client, {
  schema: {
    files,
  },
});

// Export schema for migrations
export { files } from "./schema";
export type { File, NewFile } from "./schema";
