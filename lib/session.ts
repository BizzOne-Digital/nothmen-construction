import crypto from "crypto";
import { cookies } from "next/headers";
import { connectToDatabase } from "@/lib/mongodb";
import { AdminSession } from "@/models/AdminSession";
import { AdminUser, type IAdminUser } from "@/models/AdminUser";

export const SESSION_COOKIE_NAME = "northmen_admin_session";
const SESSION_DURATION_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

function hashToken(token: string): string {
  const secret = process.env.SESSION_SECRET || "dev-secret-change-me";
  return crypto.createHmac("sha256", secret).update(token).digest("hex");
}

export async function createSession(userId: string): Promise<string> {
  await connectToDatabase();
  const token = crypto.randomBytes(32).toString("hex");
  const sessionTokenHash = hashToken(token);
  const expiresAt = new Date(Date.now() + SESSION_DURATION_MS);

  await AdminSession.create({ userId, sessionTokenHash, expiresAt });

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });

  return token;
}

export async function destroySession(): Promise<void> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (token) {
    await connectToDatabase();
    const sessionTokenHash = hashToken(token);
    await AdminSession.deleteOne({ sessionTokenHash }).catch(() => null);
  }
  cookieStore.delete(SESSION_COOKIE_NAME);
}

export async function getCurrentAdmin(): Promise<IAdminUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;

  const conn = await connectToDatabase();
  if (!conn) return null;

  const sessionTokenHash = hashToken(token);
  const session = await AdminSession.findOne({ sessionTokenHash });
  if (!session) return null;
  if (session.expiresAt.getTime() < Date.now()) {
    await AdminSession.deleteOne({ _id: session._id }).catch(() => null);
    return null;
  }

  const user = await AdminUser.findById(session.userId);
  return user;
}

export async function requireAdmin(): Promise<IAdminUser | null> {
  return getCurrentAdmin();
}

export async function requireAdminOrRedirect(): Promise<IAdminUser> {
  const { redirect } = await import("next/navigation");
  const admin = await getCurrentAdmin();
  if (!admin) {
    redirect("/admin/login");
    throw new Error("Unreachable");
  }
  return admin;
}
