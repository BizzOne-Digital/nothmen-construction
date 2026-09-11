import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { requireAdmin } from "@/lib/session";
import { FAQ } from "@/models/FAQ";
import { faqSchema } from "@/lib/validations";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  const conn = await connectToDatabase();
  if (!conn) return NextResponse.json({ items: [] });

  const items = await FAQ.find({}).sort({ sortOrder: 1 });
  return NextResponse.json({ items });
}

export async function POST(req: NextRequest) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  const conn = await connectToDatabase();
  if (!conn) return NextResponse.json({ error: "Database unavailable." }, { status: 503 });

  const body = await req.json().catch(() => null);
  const parsed = faqSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid data." },
      { status: 400 }
    );
  }

  const item = await FAQ.create(parsed.data);
  return NextResponse.json({ item });
}
