import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { StoredUpload } from "@/models/StoredUpload";
import { requireAdmin } from "@/lib/session";
import {
  ALLOWED_MIME_TYPES,
  MAX_UPLOAD_SIZE_BYTES,
  generateUploadFilename,
  isAllowedFolder,
  buildUploadUrl,
} from "@/lib/uploads";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const formData = await req.formData();
  const file = formData.get("file");
  const folder = formData.get("folder");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No file provided." }, { status: 400 });
  }
  if (typeof folder !== "string" || !isAllowedFolder(folder)) {
    return NextResponse.json({ error: "Invalid folder." }, { status: 400 });
  }
  if (!ALLOWED_MIME_TYPES[file.type]) {
    return NextResponse.json(
      { error: "Unsupported file type. Allowed: JPEG, PNG, WEBP, GIF." },
      { status: 400 }
    );
  }
  if (file.size > MAX_UPLOAD_SIZE_BYTES) {
    return NextResponse.json(
      { error: "File is too large. Maximum size is 8MB." },
      { status: 400 }
    );
  }

  const filename = generateUploadFilename(file.type);
  if (!filename) {
    return NextResponse.json({ error: "Unable to process file type." }, { status: 400 });
  }

  const conn = await connectToDatabase();
  if (!conn) {
    return NextResponse.json({ error: "Database unavailable." }, { status: 503 });
  }

  const buffer = Buffer.from(await file.arrayBuffer());

  try {
    await StoredUpload.create({
      folder,
      filename,
      mimeType: file.type,
      size: file.size,
      data: buffer,
    });
  } catch (err) {
    console.error("[api/upload] Failed to store upload:", err);
    return NextResponse.json({ error: "Failed to store the file." }, { status: 500 });
  }

  return NextResponse.json({
    success: true,
    url: buildUploadUrl(folder, filename),
    filename,
    size: file.size,
    folder,
  });
}
