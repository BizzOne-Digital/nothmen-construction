import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { requireAdmin } from "@/lib/session";
import { SiteSettings } from "@/models/SiteSettings";
import { siteSettingsSchema } from "@/lib/validations";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  const conn = await connectToDatabase();
  if (!conn) return NextResponse.json({ item: null });

  let item = await SiteSettings.findOne({});
  if (!item) {
    item = await SiteSettings.create({});
  }
  return NextResponse.json({ item });
}

export async function PATCH(req: NextRequest) {
  const admin = await requireAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  const conn = await connectToDatabase();
  if (!conn) return NextResponse.json({ error: "Database unavailable." }, { status: 503 });

  const body = await req.json().catch(() => null);
  const parsed = siteSettingsSchema.partial().safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid data." },
      { status: 400 }
    );
  }

  let item = await SiteSettings.findOne({});
  if (!item) {
    item = await SiteSettings.create(parsed.data);
  } else {
    Object.assign(item, parsed.data);
    await item.save();
  }

  return NextResponse.json({ item });
}
