// File download API endpoint
// Handles both public and private file downloads

import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { files } from "@/lib/db/schema";
import { verifyAccessCode } from "@/lib/utils/auth";
import { eq } from "drizzle-orm";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;

    // Get file from database
    const file = await db.query.files.findFirst({
      where: eq(files.id, id),
    });

    if (!file) {
      return NextResponse.json({ error: "File not found" }, { status: 404 });
    }

    // Check if file is private
    if (file.isPrivate) {
      return NextResponse.json(
        { error: "Access code required for private files" },
        { status: 401 }
      );
    }

    // Update download count
    await db
      .update(files)
      .set({ downloadCount: file.downloadCount + 1 })
      .where(eq(files.id, id));

    // Return file content
    const content = file.content || "";

    return new NextResponse(content, {
      headers: {
        "Content-Type": file.mimeType,
        "Content-Disposition": `attachment; filename="${file.originalName}"`,
        "Content-Length": file.size.toString(),
      },
    });
  } catch (error) {
    console.error("Download error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const formData = await request.formData();
    const accessCode = formData.get("accessCode") as string;

    if (!accessCode) {
      return NextResponse.json(
        { error: "Access code is required" },
        { status: 400 }
      );
    }

    // Get file from database
    const file = await db.query.files.findFirst({
      where: eq(files.id, id),
    });

    if (!file) {
      return NextResponse.json({ error: "File not found" }, { status: 404 });
    }

    // Verify access code for private files
    if (file.isPrivate && file.accessCodeHash) {
      const isValid = await verifyAccessCode(accessCode, file.accessCodeHash);
      if (!isValid) {
        return NextResponse.json(
          { error: "Invalid access code" },
          { status: 401 }
        );
      }
    }

    // Update download count
    await db
      .update(files)
      .set({ downloadCount: file.downloadCount + 1 })
      .where(eq(files.id, id));

    // Return file content
    const content = file.content || "";

    return new NextResponse(content, {
      headers: {
        "Content-Type": file.mimeType,
        "Content-Disposition": `attachment; filename="${file.originalName}"`,
        "Content-Length": file.size.toString(),
      },
    });
  } catch (error) {
    console.error("Download error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
