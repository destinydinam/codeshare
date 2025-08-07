// Validation utilities for CodeShare
// Handles validation for file uploads, access codes, and other inputs

import { isBinaryFile } from "./file-detection";

// File size limits (in bytes)
export const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
export const MAX_CONTENT_SIZE = 100 * 1024; // 100KB for direct content

// Allowed file types for upload
const ALLOWED_MIME_TYPES = [
  // Text files
  "text/plain",
  "text/html",
  "text/css",
  "text/javascript",
  "text/xml",
  "text/markdown",
  "text/csv",

  // Code files
  "application/json",
  "application/xml",
  "application/javascript",
  "application/x-python-code",
  "application/x-java-source",
  "application/x-c++src",
  "application/x-csrc",
  "application/x-php",
  "application/x-ruby",
  "application/x-go",
  "application/x-rust",
  "application/x-swift",
  "application/x-kotlin",
  "application/x-scala",
  "application/x-clojure",
  "application/x-haskell",
  "application/x-erlang",
  "application/x-elixir",
  "application/x-fsharp",
  "application/x-dart",
  "application/x-lua",
  "application/x-perl",
  "application/x-r",
  "application/x-matlab",

  // Source code files (often have generic mime types)
  "text/x-python",
  "text/x-java-source",
  "text/x-c++src",
  "text/x-csrc",
  "text/x-php",
  "text/x-ruby",
  "text/x-go",
  "text/x-rust",
  "text/x-swift",
  "text/x-kotlin",
  "text/x-scala",
  "text/x-clojure",
  "text/x-haskell",
  "text/x-erlang",
  "text/x-elixir",
  "text/x-fsharp",
  "text/x-dart",
  "text/x-lua",
  "text/x-perl",
  "text/x-r",
  "text/x-matlab",
];

/**
 * Validate file size
 * @param size - File size in bytes
 * @param isContent - Whether this is direct content upload
 * @returns Validation result with error message if invalid
 */
export function validateFileSize(
  size: number,
  isContent = false
): { valid: boolean; error?: string } {
  const maxSize = isContent ? MAX_CONTENT_SIZE : MAX_FILE_SIZE;

  if (size > maxSize) {
    const maxSizeMB = maxSize / (1024 * 1024);
    return {
      valid: false,
      error: `File size must be less than ${maxSizeMB}MB`,
    };
  }

  return { valid: true };
}

/**
 * Validate file type
 * @param mimeType - MIME type of the file
 * @param filename - Original filename
 * @returns Validation result with error message if invalid
 */
export function validateFileType(
  mimeType: string,
  filename: string
): { valid: boolean; error?: string } {
  // Add null/undefined check for filename
  if (!filename || typeof filename !== "string") {
    return {
      valid: false,
      error: "Invalid filename provided",
    };
  }

  // Check if it's a binary file
  if (isBinaryFile(filename)) {
    return {
      valid: false,
      error:
        "Binary files are not allowed. Please upload text or code files only.",
    };
  }

  // Check if MIME type is allowed
  if (!ALLOWED_MIME_TYPES.includes(mimeType)) {
    // For files with generic mime types, check the extension
    const extension = filename.split(".").pop()?.toLowerCase();
    if (!extension || isBinaryFile(filename)) {
      return {
        valid: false,
        error:
          "File type not supported. Please upload text or code files only.",
      };
    }
  }

  return { valid: true };
}

/**
 * Validate access code
 * @param code - Access code to validate
 * @returns Validation result with error message if invalid
 */
export function validateAccessCode(code: string): {
  valid: boolean;
  error?: string;
} {
  if (!code || code.trim().length === 0) {
    return {
      valid: false,
      error: "Access code is required",
    };
  }

  if (code.length < 4) {
    return {
      valid: false,
      error: "Access code must be at least 4 characters long",
    };
  }

  if (code.length > 50) {
    return {
      valid: false,
      error: "Access code must be less than 50 characters",
    };
  }

  return { valid: true };
}

/**
 * Validate filename
 * @param filename - Filename to validate
 * @returns Validation result with error message if invalid
 */
export function validateFilename(filename: string): {
  valid: boolean;
  error?: string;
} {
  if (!filename || filename.trim().length === 0) {
    return {
      valid: false,
      error: "Filename is required",
    };
  }

  if (filename.length > 255) {
    return {
      valid: false,
      error: "Filename must be less than 255 characters",
    };
  }

  // Check for invalid characters
  const invalidChars = /[<>:"/\\|?*]/;
  if (invalidChars.test(filename)) {
    return {
      valid: false,
      error: "Filename contains invalid characters",
    };
  }

  return { valid: true };
}

/**
 * Validate file content for direct uploads
 * @param content - File content to validate
 * @returns Validation result with error message if invalid
 */
export function validateFileContent(content: string): {
  valid: boolean;
  error?: string;
} {
  if (!content || content.trim().length === 0) {
    return {
      valid: false,
      error: "File content is required",
    };
  }

  // Check for null bytes (binary content)
  if (content.includes("\0")) {
    return {
      valid: false,
      error: "File contains binary data. Please upload text files only.",
    };
  }

  return { valid: true };
}
