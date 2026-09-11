import crypto from "crypto";
import { connectToDatabase } from "@/lib/mongodb";
import { StoredUpload, UPLOAD_FOLDERS, type UploadFolder } from "@/models/StoredUpload";

export const MAX_UPLOAD_SIZE_BYTES = 8 * 1024 * 1024; // 8MB

export const ALLOWED_MIME_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
};

export function isAllowedFolder(folder: string): folder is UploadFolder {
  return (UPLOAD_FOLDERS as readonly string[]).includes(folder);
}

export function isSafeFilename(filename: string): boolean {
  if (!filename) return false;
  if (filename.includes("..") || filename.includes("\\") || filename.includes("/")) {
    return false;
  }
  return /^[a-zA-Z0-9._-]+$/.test(filename);
}

export function generateUploadFilename(mimeType: string): string | null {
  const ext = ALLOWED_MIME_TYPES[mimeType];
  if (!ext) return null;
  const random = crypto.randomBytes(8).toString("hex");
  return `${Date.now()}-${random}.${ext}`;
}

export function buildUploadUrl(folder: string, filename: string): string {
  return `/api/uploads/${folder}/${filename}`;
}

/**
 * Deletes a StoredUpload document referenced by its public URL. Only acts on
 * URLs that look like /api/uploads/{folder}/{filename} — anything else
 * (Unsplash URLs, empty strings, external links) is ignored.
 */
export async function deleteStoredUploadByUrl(url: string | undefined | null): Promise<void> {
  if (!url) return;
  const match = url.match(/^\/api\/uploads\/([^/]+)\/([^/]+)$/);
  if (!match) return;

  const [, folder, filename] = match;
  if (!isAllowedFolder(folder) || !isSafeFilename(filename)) return;

  const conn = await connectToDatabase();
  if (!conn) return;

  await StoredUpload.deleteOne({ folder, filename }).catch(() => null);
}
