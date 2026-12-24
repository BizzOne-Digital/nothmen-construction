"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { PROJECT_CATEGORIES, type ProjectPhoto } from "@/lib/gallery";

export default function ProjectGallery({ photos: all }: { photos: ProjectPhoto[] }) {
  const [filter, setFilter] = useState<string>("All");
  const [open, setOpen] = useState<number | null>(null);
  const photos = useMemo(
    () => (filter === "All" ? all : all.filter((p) => p.category === filter)),
    [all, filter]
  );
  const tabs = ["All", ...PROJECT_CATEGORIES];

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (dir: number) =>
      setOpen((i) => (i === null ? i : (i + dir + photos.length) % photos.length)),
    [photos.length]
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close, step]);

  return (
    <>
      <div className="mb-10 flex flex-wrap justify-center gap-2">
        {tabs.map((t) => {
          const count = t === "All" ? all.length : all.filter((p) => p.category === t).length;
          const active = filter === t;
          return (
            <button
              key={t}
              type="button"
              onClick={() => { setFilter(t); setOpen(null); }}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                active
                  ? "bg-[var(--primary-blue)] text-white"
                  : "bg-white text-[var(--text-dark)] hover:bg-[var(--light-gray)]"
              }`}
              aria-pressed={active}
            >
              {t} <span className={active ? "text-white/70" : "text-[var(--text-muted)]"}>({count})</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
        {photos.map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => setOpen(i)}
            className="img-zoom group relative aspect-[4/3] overflow-hidden rounded-xl bg-gray-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-blue)]"
            aria-label={`Open project photo ${i + 1}`}
          >
            <Image
              src={photo.src}
              alt={`${photo.category}: ${photo.caption ?? "project photo"} by Northmen Construction`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 300px"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 text-left">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--blue-light)]">
                {photo.category}
              </span>
              {photo.caption && <p className="text-xs font-semibold text-white">{photo.caption}</p>}
            </div>
          </button>
        ))}
      </div>

      {open !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
          onClick={close}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={close}
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); step(-1); }}
            className="absolute left-2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 sm:left-6"
            aria-label="Previous photo"
          >
            <ChevronLeft className="h-7 w-7" />
          </button>
          <div className="relative h-[80vh] w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <Image
              src={photos[open].src}
              alt={`${photos[open].category}: ${photos[open].caption ?? "project photo"} by Northmen Construction`}
              fill
              className="object-contain"
              sizes="100vw"
              priority
            />
          </div>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); step(1); }}
            className="absolute right-2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 sm:right-6"
            aria-label="Next photo"
          >
            <ChevronRight className="h-7 w-7" />
          </button>
          <p className="absolute bottom-4 text-sm text-white/70">
            {photos[open].category}
            {photos[open].caption ? ` · ${photos[open].caption}` : ""} · {open + 1} / {photos.length}
          </p>
        </div>
      )}
    </>
  );
}
