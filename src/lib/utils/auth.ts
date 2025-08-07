// Authentication utilities for CodeShare
// Uses Oslo (Argon2id) for secure password hashing

import { Argon2id } from "oslo/password";

/**
 * Hash an access code using Argon2id
 * @param code - The access code to hash
 * @returns The hashed access code
 */
export async function hashAccessCode(code: string): Promise<string> {
  return await new Argon2id().hash(code);
}

/**
 * Verify an access code against its hash
 * @param code - The access code to verify
 * @param hash - The hashed access code to compare against
 * @returns True if the code matches the hash
 */
export async function verifyAccessCode(
  code: string,
  hash: string
): Promise<boolean> {
  return await new Argon2id().verify(hash, code);
}

/**
 * Generate a random access code
 * @param length - Length of the access code (default: 8)
 * @returns A random access code
 */
export function generateAccessCode(length: number = 8): string {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";

  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }

  return result;
}
