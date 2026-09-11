import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { requireAdmin } from "@/lib/session";
import { PageContent } from "@/models/PageContent";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  const conn = await connectToDatabase();
  if (!conn) return NextResponse.json({ item: null });

  const page = req.nextUrl.searchParams.get("page") || "home";
  const section = req.nextUrl.searchParams.get("section") || "hero";

  const item = await PageContent.findOne({ page, section });
  return NextResponse.json({ item });
}

export async function PATCH(req: NextRequest) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  const conn = await connectToDatabase();
  if (!conn) return NextResponse.json({ error: "Database unavailable." }, { status: 503 });

  const body = await req.json().catch(() => null);
  if (!body || typeof body.page !== "string" || typeof body.section !== "string") {
    return NextResponse.json({ error: "page and section are required." }, { status: 400 });
  }

  const item = await PageContent.findOneAndUpdate(
    { page: body.page, section: body.section },
    { data: body.data ?? {} },
    { new: true, upsert: true }
  );

  return NextResponse.json({ item });
}
