import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { requireAdmin } from "@/lib/session";
import { Testimonial } from "@/models/Testimonial";
import { testimonialSchema } from "@/lib/validations";
import { deleteStoredUploadByUrl } from "@/lib/uploads";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  const conn = await connectToDatabase();
  if (!conn) return NextResponse.json({ error: "Database unavailable." }, { status: 503 });

  const { id } = await params;
  const body = await req.json().catch(() => null);
  const parsed = testimonialSchema.partial().safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid data." },
      { status: 400 }
    );
  }

  const existing = await Testimonial.findById(id);
  if (!existing) return NextResponse.json({ error: "Not found." }, { status: 404 });

  if (
    parsed.data.photoUrl !== undefined &&
    parsed.data.photoUrl !== existing.photoUrl &&
    existing.photoUrl
  ) {
    await deleteStoredUploadByUrl(existing.photoUrl);
  }

  Object.assign(existing, parsed.data);
  await existing.save();

  return NextResponse.json({ item: existing });
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  const conn = await connectToDatabase();
  if (!conn) return NextResponse.json({ error: "Database unavailable." }, { status: 503 });

  const { id } = await params;
  const existing = await Testimonial.findByIdAndDelete(id);
  if (existing?.photoUrl) {
    await deleteStoredUploadByUrl(existing.photoUrl);
  }

  return NextResponse.json({ success: true });
}
