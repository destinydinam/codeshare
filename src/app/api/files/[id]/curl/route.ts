// Curl download API endpoint
// Handles file downloads via curl command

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
    console.error("Curl download error:", error);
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
    console.error("Curl download error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
