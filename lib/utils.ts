import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

const PLACEHOLDER_IMAGE =
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop";

/**
 * Resolves an image source string coming from the database into something
 * safe to hand to next/image. Missing values and legacy local `/uploads/`
 * paths (from a previous disk-based implementation) fall back to a generic
 * placeholder; everything else (Unsplash URLs or `/api/uploads/...` URLs)
 * passes through untouched.
 */
export function resolveImageSrc(src: string | undefined | null): string {
  if (!src) return PLACEHOLDER_IMAGE;
  if (src.startsWith("/uploads/")) return PLACEHOLDER_IMAGE;
  return src;
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function formatDate(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toLocaleDateString("en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
