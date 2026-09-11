import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import BreadcrumbJsonLd from "@/components/ui/BreadcrumbJsonLd";
import { getPublishedServices } from "@/lib/data";
import { SERVICE_DEFS } from "@/lib/constants";
import { resolveImageSrc } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Northmen Construction's full range of services: home remodeling, window and structural work, custom decks and patios, pergolas, siding and fencing across Hamilton, Oakville and the GTA.",
  alternates: { canonical: "/services" },
};

export default async function ServicesPage() {
  const dbServices = await getPublishedServices();

  const services =
    dbServices.length > 0
      ? dbServices.map((s) => ({
          slug: s.slug,
          title: s.title,
          description: s.description,
          bullets: s.bullets,
          image: s.imageUrl,
        }))
      : SERVICE_DEFS;

  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Services", path: "/services" }]} />
      <section className="bg-[var(--navy)] py-20 text-white">
        <Container>
          <Reveal className="max-w-3xl">
            <Eyebrow light>What We Build</Eyebrow>
            <h1 className="mt-3 text-4xl font-bold sm:text-5xl">
              Full-Service Renovation &amp; Construction
            </h1>
            <p className="mt-5 text-white/70">
              Northmen Construction delivers five core service lines for
              homeowners across Stoney Creek, Hamilton, Oakville and the GTA
              — from full interior remodels to outdoor living upgrades.
            </p>
          </Reveal>
        </Container>
      </section>

      <div className="divide-y divide-[var(--light-gray)]">
        {services.map((service, i) => (
          <section key={service.slug} className={i % 2 === 1 ? "bg-[var(--off-white)]" : ""}>
            <Container className="py-20">
              <div
                className={`grid items-center gap-12 lg:grid-cols-2 ${
                  i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <Reveal className="img-zoom relative h-[360px] w-full overflow-hidden rounded-2xl">
                  <Image
                    src={resolveImageSrc(service.image)}
                    alt={service.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 600px"
                  />
                </Reveal>
                <Reveal delay={120}>
                  <h2 className="text-3xl font-bold text-[var(--text-dark)]">
                    {service.title}
                  </h2>
                  <p className="mt-4 text-[var(--text-muted)]">{service.description}</p>
                  <ul className="mt-6 space-y-3">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3">
                        <CheckCircle2
                          size={19}
                          className="mt-0.5 shrink-0 text-[var(--primary-blue)]"
                        />
                        <span className="text-[var(--text-dark)]">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            </Container>
          </section>
        ))}
      </div>

      <section className="bg-[var(--primary-blue)] py-16 text-center text-white">
        <Container>
          <Reveal>
            <h2 className="text-2xl font-bold sm:text-3xl">
              Contact us today for a free, no-obligation estimate on your next
              project.
            </h2>
            <Link
              href="/contact"
              className="mt-7 inline-block rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-[var(--primary-blue)] transition-colors hover:bg-[var(--off-white)]"
            >
              Get a Free Quote
            </Link>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
