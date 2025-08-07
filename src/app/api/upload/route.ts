// File upload API endpoint
// Handles both file uploads and direct content uploads

import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { files } from "@/lib/db/schema";
import { hashAccessCode, generateAccessCode } from "@/lib/utils/auth";
import {
  validateFileSize,
  validateFileType,
  validateAccessCode,
  validateFilename,
  validateFileContent,
  MAX_FILE_SIZE,
  MAX_CONTENT_SIZE,
} from "@/lib/utils/validation";
import { getLanguageFromFilename } from "@/lib/utils/file-detection";
import { eq } from "drizzle-orm";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();

    // Extract form data
    const file = formData.get("file") as File | null;
    const content = formData.get("content") as string | null;
    const filename = formData.get("filename") as string | null;
    const accessCode = formData.get("accessCode") as string | null;

    // Determine if file is private based on access code presence
    const isPrivate = !!accessCode;

    // Handle file upload
    if (file) {
      // Validate file size
      const sizeValidation = validateFileSize(file.size);
      if (!sizeValidation.valid) {
        return NextResponse.json(
          { error: sizeValidation.error },
          { status: 400 }
        );
      }

      // Validate file type - ensure filename is available
      const typeValidation = validateFileType(file.type, file.name);
      if (!typeValidation.valid) {
        return NextResponse.json(
          { error: typeValidation.error },
          { status: 400 }
        );
      }

      // Read file content
      const fileContent = await file.text();

      // Validate file content
      const contentValidation = validateFileContent(fileContent);
      if (!contentValidation.valid) {
        return NextResponse.json(
          { error: contentValidation.error },
          { status: 400 }
        );
      }

      // Generate file ID
      const fileId = generateFileId();

      // Handle access code for private files
      let accessCodeHash: string | null = null;
      if (isPrivate) {
        if (!accessCode) {
          return NextResponse.json(
            { error: "Access code is required for private files" },
            { status: 400 }
          );
        }

        const codeValidation = validateAccessCode(accessCode);
        if (!codeValidation.valid) {
          return NextResponse.json(
            { error: codeValidation.error },
            { status: 400 }
          );
        }

        accessCodeHash = await hashAccessCode(accessCode);
      }

      // Save to database
      await db.insert(files).values({
        id: fileId,
        filename: fileId,
        originalName: file.name,
        size: file.size,
        mimeType: file.type,
        content: fileContent,
        isPrivate,
        accessCodeHash,
        downloadCount: 0,
      });

      // Generate URL using request origin as fallback
      const baseUrl =
        process.env.NEXT_PUBLIC_APP_URL || `${request.nextUrl.origin}`;
      const fileUrl = `${baseUrl}/v/${fileId}`;

      return NextResponse.json({
        success: true,
        fileId,
        filename: file.name,
        size: file.size,
        isPrivate,
        url: fileUrl,
      });
    }

    // Handle direct content upload
    if (content) {
      if (!filename) {
        return NextResponse.json(
          { error: "Filename is required for content upload" },
          { status: 400 }
        );
      }

      // Validate filename
      const filenameValidation = validateFilename(filename);
      if (!filenameValidation.valid) {
        return NextResponse.json(
          { error: filenameValidation.error },
          { status: 400 }
        );
      }

      // Validate content size
      const contentSize = new TextEncoder().encode(content).length;
      const sizeValidation = validateFileSize(contentSize, true);
      if (!sizeValidation.valid) {
        return NextResponse.json(
          { error: sizeValidation.error },
          { status: 400 }
        );
      }

      // Validate content
      const contentValidation = validateFileContent(content);
      if (!contentValidation.valid) {
        return NextResponse.json(
          { error: contentValidation.error },
          { status: 400 }
        );
      }

      // Generate file ID
      const fileId = generateFileId();

      // Handle access code for private files
      let accessCodeHash: string | null = null;
      if (isPrivate) {
        if (!accessCode) {
          return NextResponse.json(
            { error: "Access code is required for private files" },
            { status: 400 }
          );
        }

        const codeValidation = validateAccessCode(accessCode);
        if (!codeValidation.valid) {
          return NextResponse.json(
            { error: codeValidation.error },
            { status: 400 }
          );
        }
        accessCodeHash = await hashAccessCode(accessCode);
      }

      // Save to database
      await db.insert(files).values({
        id: fileId,
        filename: fileId,
        originalName: filename,
        size: contentSize,
        mimeType: "text/plain",
        content,
        isPrivate,
        accessCodeHash,
        downloadCount: 0,
      });

      // Generate URL using request origin as fallback
      const baseUrl =
        process.env.NEXT_PUBLIC_APP_URL || `${request.nextUrl.origin}`;
      const fileUrl = `${baseUrl}/v/${fileId}`;

      return NextResponse.json({
        success: true,
        fileId,
        filename,
        size: contentSize,
        isPrivate,
        url: fileUrl,
      });
    }

    return NextResponse.json(
      { error: "No file or content provided" },
      { status: 400 }
    );
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

/**
 * Generate a unique file ID
 * @returns A unique file identifier
 */
function generateFileId(): string {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";

  for (let i = 0; i < 12; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }

  return result;
}
