import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { requireAdmin } from "@/lib/session";
import { Lead } from "@/models/Lead";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  const conn = await connectToDatabase();
  if (!conn) return NextResponse.json({ items: [] });

  const items = await Lead.find({}).sort({ createdAt: -1 });
  return NextResponse.json({ items });
}
