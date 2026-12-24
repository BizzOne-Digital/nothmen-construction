import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import BreadcrumbJsonLd from "@/components/ui/BreadcrumbJsonLd";
import ProjectGallery from "@/components/gallery/ProjectGallery";
import { PROJECT_PHOTOS } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "Our Projects",
  description:
    "Photos of real renovation work by Northmen Construction — flooring, trim, interior finishing and more across Stoney Creek, Hamilton, Oakville and the GTA.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Projects", path: "/projects" }]} />
      <section className="bg-[var(--navy)] py-20 text-white">
        <Container>
          <Reveal className="max-w-3xl">
            <Eyebrow light>Our Work</Eyebrow>
            <h1 className="mt-3 text-4xl font-bold sm:text-5xl">Our Projects</h1>
            <p className="mt-5 text-white/70">
              Real photos from our job sites, grouped by project type. Pick a category below, or click any photo to view it full size.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-[var(--off-white)] py-20">
        <Container>
          <ProjectGallery photos={PROJECT_PHOTOS} />
          <div className="mt-14 text-center">
            <Link
              href="/contact"
              className="inline-block rounded-full bg-[var(--primary-blue)] px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--blue-dark)]"
            >
              Start Your Project
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
