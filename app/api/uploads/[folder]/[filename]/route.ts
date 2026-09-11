import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { StoredUpload } from "@/models/StoredUpload";
import { isAllowedFolder, isSafeFilename } from "@/lib/uploads";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ folder: string; filename: string }> }
) {
  const { folder, filename } = await params;

  if (!isAllowedFolder(folder) || !isSafeFilename(filename)) {
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }

  const conn = await connectToDatabase();
  if (!conn) {
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }

  const upload = await StoredUpload.findOne({ folder, filename });
  if (!upload) {
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }

  return new NextResponse(new Uint8Array(upload.data), {
    status: 200,
    headers: {
      "Content-Type": upload.mimeType,
      "Content-Length": String(upload.size),
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
