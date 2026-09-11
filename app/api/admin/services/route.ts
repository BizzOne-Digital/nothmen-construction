import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { requireAdmin } from "@/lib/session";
import { Service } from "@/models/Service";
import { serviceSchema } from "@/lib/validations";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  const conn = await connectToDatabase();
  if (!conn) return NextResponse.json({ items: [] });

  const items = await Service.find({}).sort({ sortOrder: 1 });
  return NextResponse.json({ items });
}

export async function POST(req: NextRequest) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  const conn = await connectToDatabase();
  if (!conn) return NextResponse.json({ error: "Database unavailable." }, { status: 503 });

  const body = await req.json().catch(() => null);
  const parsed = serviceSchema.partial({ bullets: true }).safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid data." },
      { status: 400 }
    );
  }

  try {
    const item = await Service.create(parsed.data);
    return NextResponse.json({ item });
  } catch (err: unknown) {
    const message =
      err && typeof err === "object" && "code" in err && (err as { code: number }).code === 11000
        ? "A service with this slug already exists."
        : "Failed to create service.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
