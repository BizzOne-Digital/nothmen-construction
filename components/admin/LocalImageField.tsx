"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import toast from "react-hot-toast";
import { ImagePlus, X, Loader2 } from "lucide-react";
import { resolveImageSrc } from "@/lib/utils";

type UploadFolder = "products" | "gallery" | "pages" | "misc";

export default function LocalImageField({
  label,
  value,
  onChange,
  folder = "misc",
}: {
  label: string;
  value: string;
  onChange: (url: string) => void;
  folder?: UploadFolder;
}) {
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (file: File) => {
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", folder);

      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const json = await res.json();

      if (!res.ok) {
        toast.error(json.error || "Upload failed.");
        return;
      }

      onChange(json.url);
      toast.success("Image uploaded.");
    } catch {
      toast.error("Upload failed. Please try again.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div>
      <label className="mb-1.5 block text-sm font-semibold text-[var(--text-dark)]">
        {label}
      </label>
      <div className="flex items-center gap-4">
        <div className="relative h-24 w-32 shrink-0 overflow-hidden rounded-lg border border-[var(--light-gray)] bg-[var(--off-white)]">
          <Image
            src={resolveImageSrc(value)}
            alt={label}
            fill
            className="object-cover"
            sizes="128px"
          />
        </div>
        <div className="flex flex-col gap-2">
          <button
            type="button"
            disabled={uploading}
            onClick={() => inputRef.current?.click()}
            className="flex items-center gap-2 rounded-lg border border-[var(--light-gray)] px-4 py-2 text-sm font-medium text-[var(--text-dark)] hover:bg-[var(--off-white)] disabled:opacity-60"
          >
            {uploading ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <ImagePlus size={16} />
            )}
            {value ? "Replace Image" : "Upload Image"}
          </button>
          {value && (
            <button
              type="button"
              onClick={() => onChange("")}
              className="flex items-center gap-2 text-xs font-medium text-red-600 hover:underline"
            >
              <X size={14} /> Remove
            </button>
          )}
        </div>
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFile(file);
          }}
        />
      </div>
    </div>
  );
}
