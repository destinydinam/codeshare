import {
  pgTable,
  text,
  timestamp,
  integer,
  boolean,
} from "drizzle-orm/pg-core";

// Database schema for CodeShare application
// This table stores file metadata and access information
export const files = pgTable("files", {
  // Unique identifier for the file
  id: text("id").primaryKey(),

  // File metadata
  filename: text("filename").notNull(),
  originalName: text("original_name").notNull(),
  size: integer("size").notNull(),
  mimeType: text("mime_type").notNull(),

  // File content and storage
  content: text("content"), // For direct content uploads

  // Access control
  isPrivate: boolean("is_private").notNull().default(false),
  accessCodeHash: text("access_code_hash"), // Hashed access code for private files

  // Tracking
  downloadCount: integer("download_count").notNull().default(0),

  // Timestamps
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Type for file records
export type File = typeof files.$inferSelect;
export type NewFile = typeof files.$inferInsert;
