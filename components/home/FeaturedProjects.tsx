import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import { resolveImageSrc } from "@/lib/utils";
import { HOMEPAGE_PHOTOS } from "@/lib/gallery";
import type { IProject } from "@/models/Project";

export default function FeaturedProjects({ projects }: { projects: IProject[] }) {
  const items =
    projects.length > 0
      ? projects.slice(0, 6).map((p) => ({
          key: p.slug,
          title: p.title,
          category: p.category,
          image: p.coverImageUrl,
        }))
      : HOMEPAGE_PHOTOS.map((ph) => ({
          key: ph.src,
          title: ph.caption ?? "",
          category: ph.category,
          image: ph.src,
        }));

  return (
    <section className="bg-[var(--off-white)] py-24">
      <Container>
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <Eyebrow>Project Inspiration</Eyebrow>
            <h2 className="mt-3 text-3xl font-bold text-[var(--text-dark)] sm:text-4xl">
              Our Recent Projects
            </h2>
            <p className="mt-4 text-[var(--text-muted)]">
              Real photos from Northmen Construction job sites, showing the
              quality and finish we deliver on every renovation.
            </p>
          </div>
          <Link
            href="/projects"
            className="rounded-full bg-[var(--primary-blue)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--blue-dark)]"
          >
            View All Projects
          </Link>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <Reveal key={item.key} delay={i * 80}>
              <div className="img-zoom card-lift group relative h-72 w-full overflow-hidden rounded-2xl">
                <Image
                  src={resolveImageSrc(item.image)}
                  alt={item.title || "Northmen Construction renovation project"}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 400px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[var(--blue-light)]">
                    {item.category}
                  </span>
                  {item.title && <h3 className="mt-1 text-lg font-bold text-white">{item.title}</h3>}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
