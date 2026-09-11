import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import { SERVICE_DEFS } from "@/lib/constants";
import { resolveImageSrc } from "@/lib/utils";
import type { IService } from "@/models/Service";

export default function ServicesSection({ services }: { services: IService[] }) {
  const items =
    services.length > 0
      ? services.map((s) => ({
          slug: s.slug,
          title: s.title,
          shortDescription: s.shortDescription,
          image: s.imageUrl,
        }))
      : SERVICE_DEFS;

  return (
    <section className="py-24">
      <Container>
        <Reveal className="max-w-2xl">
          <Eyebrow>What We Do</Eyebrow>
          <h2 className="mt-3 text-3xl font-bold text-[var(--text-dark)] sm:text-4xl">
            Renovation &amp; Build Services
          </h2>
          <p className="mt-4 text-[var(--text-muted)]">
            From full interior remodels to outdoor living upgrades, Northmen
            Construction covers every stage of your home&apos;s transformation.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((service, i) => (
            <Reveal key={service.slug} delay={i * 90}>
              <div className="card-lift group h-full overflow-hidden rounded-2xl border border-[var(--light-gray)] bg-white">
                <div className="img-zoom relative h-56 w-full">
                  <Image
                    src={resolveImageSrc(service.image)}
                    alt={service.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 400px"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-[var(--text-dark)]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                    {service.shortDescription}
                  </p>
                  <Link
                    href="/services"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--primary-blue)]"
                  >
                    Learn More
                    <ArrowRight
                      size={16}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
