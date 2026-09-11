import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { requireAdmin } from "@/lib/session";
import { Project } from "@/models/Project";
import { projectSchema } from "@/lib/validations";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  const conn = await connectToDatabase();
  if (!conn) return NextResponse.json({ items: [] });

  const items = await Project.find({}).sort({ sortOrder: 1 });
  return NextResponse.json({ items });
}

export async function POST(req: NextRequest) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  const conn = await connectToDatabase();
  if (!conn) return NextResponse.json({ error: "Database unavailable." }, { status: 503 });

  const body = await req.json().catch(() => null);
  const parsed = projectSchema.partial({ galleryImageUrls: true }).safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid data." },
      { status: 400 }
    );
  }

  try {
    const item = await Project.create(parsed.data);
    return NextResponse.json({ item });
  } catch (err: unknown) {
    const message =
      err && typeof err === "object" && "code" in err && (err as { code: number }).code === 11000
        ? "A project with this slug already exists."
        : "Failed to create project.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
