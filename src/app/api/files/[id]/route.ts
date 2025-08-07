// File viewing API endpoint
// Returns file metadata and content for viewing

import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { files } from "@/lib/db/schema";
import { verifyAccessCode } from "@/lib/utils/auth";
import { getLanguageFromFilename } from "@/lib/utils/file-detection";
import { eq } from "drizzle-orm";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const searchParams = request.nextUrl.searchParams;
    const accessCode = searchParams.get("accessCode");

    // Get file from database
    const file = await db.query.files.findFirst({
      where: eq(files.id, id),
    });

    if (!file) {
      return NextResponse.json({ error: "File not found" }, { status: 404 });
    }

    // Check if file is private and verify access code
    if (file.isPrivate) {
      if (!accessCode) {
        return NextResponse.json(
          { error: "Access code is required for private files" },
          { status: 401 }
        );
      }

      if (file.accessCodeHash) {
        const isValid = await verifyAccessCode(accessCode, file.accessCodeHash);
        if (!isValid) {
          return NextResponse.json(
            { error: "Invalid access code" },
            { status: 401 }
          );
        }
      }
    }

    // Get language for syntax highlighting
    const language = getLanguageFromFilename(file.originalName);

    // Return file data
    return NextResponse.json({
      id: file.id,
      filename: file.originalName,
      size: file.size,
      mimeType: file.mimeType,
      content: file.content,
      language,
      isPrivate: file.isPrivate,
      downloadCount: file.downloadCount,
      createdAt: file.createdAt,
    });
  } catch (error) {
    console.error("File view error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const formData = await request.formData();
    const accessCode = formData.get("accessCode") as string;

    // Get file from database
    const file = await db.query.files.findFirst({
      where: eq(files.id, id),
    });

    if (!file) {
      return NextResponse.json({ error: "File not found" }, { status: 404 });
    }

    // Check if file is private and verify access code
    if (file.isPrivate) {
      if (!accessCode) {
        return NextResponse.json(
          { error: "Access code is required for private files" },
          { status: 401 }
        );
      }

      if (file.accessCodeHash) {
        const isValid = await verifyAccessCode(accessCode, file.accessCodeHash);
        if (!isValid) {
          return NextResponse.json(
            { error: "Invalid access code" },
            { status: 401 }
          );
        }
      }
    }

    // Delete file from database
    await db.delete(files).where(eq(files.id, id));

    return NextResponse.json({
      success: true,
      message: "File deleted successfully",
    });
  } catch (error) {
    console.error("File deletion error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
