import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Target, HeartHandshake, ShieldCheck, MapPin } from "lucide-react";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import BreadcrumbJsonLd from "@/components/ui/BreadcrumbJsonLd";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Northmen Construction, a Stoney Creek based renovation company serving Hamilton, Oakville and the GTA with honest craftsmanship and clear communication.",
  alternates: { canonical: "/about" },
};

const VALUES = [
  {
    icon: Target,
    title: "Precision & Craftsmanship",
    body: "Every cut, seam and finish is held to a standard that reflects our name — work that looks right and holds up for years.",
  },
  {
    icon: HeartHandshake,
    title: "Honest Communication",
    body: "No surprises. We walk you through the scope, timeline and cost of your project before a single tool touches your home.",
  },
  {
    icon: ShieldCheck,
    title: "Accountability",
    body: "Licensed, insured, and fully accountable for the quality of our work from the first estimate to the final walkthrough.",
  },
];

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "About", path: "/about" }]} />
      <section className="bg-[var(--navy)] py-20 text-white">
        <Container>
          <Reveal className="max-w-3xl">
            <Eyebrow light>Our Story</Eyebrow>
            <h1 className="mt-3 text-4xl font-bold sm:text-5xl">
              Built On Craftsmanship, Trust and Hard Work
            </h1>
            <p className="mt-5 text-white/70">
              Northmen Construction started with a simple idea: homeowners
              deserve a renovation partner who shows up, communicates clearly,
              and delivers work that lasts. Based in Stoney Creek, Ontario,
              we&apos;ve grown by treating every home we touch as if it were our
              own — carrying that same standard across Hamilton, Oakville and
              the wider GTA.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="py-20">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="img-zoom relative h-[420px] w-full overflow-hidden rounded-2xl">
            <Image
              src="/about.png"
              alt="Northmen Construction crew working on a renovation project"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 600px"
            />
          </Reveal>
          <Reveal delay={120}>
            <Eyebrow>Our Mission</Eyebrow>
            <h2 className="mt-3 text-3xl font-bold text-[var(--text-dark)]">
              Renovations Managed Around Your Life, Not the Other Way Around
            </h2>
            <p className="mt-4 text-[var(--text-muted)]">
              We know a renovation disrupts your routine. Our mission is to
              minimize that disruption through careful planning, realistic
              timelines, and a crew that respects your home and your time.
              From the initial walkthrough to the final coat of paint,
              you&apos;ll always know what&apos;s happening and when.
            </p>
            <p className="mt-4 text-[var(--text-muted)]">
              We take on full home remodels, structural work, decks, pergolas,
              siding and fencing — bringing the same level of care to a small
              upgrade as we do to a whole-home transformation.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-[var(--off-white)] py-20">
        <Container>
          <Reveal className="max-w-2xl">
            <Eyebrow>Our Values</Eyebrow>
            <h2 className="mt-3 text-3xl font-bold text-[var(--text-dark)]">
              What Guides Every Project
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {VALUES.map((v, i) => (
              <Reveal
                key={v.title}
                delay={i * 100}
                className="card-lift rounded-2xl border border-[var(--light-gray)] bg-white p-7"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--primary-blue)]/10 text-[var(--primary-blue)]">
                  <v.icon size={22} />
                </div>
                <h3 className="mt-4 text-lg font-bold text-[var(--text-dark)]">
                  {v.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  {v.body}
                </p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <Eyebrow>Service Area</Eyebrow>
            <h2 className="mt-3 text-3xl font-bold text-[var(--text-dark)]">
              Proudly Serving Southern Ontario
            </h2>
            <p className="mt-4 text-[var(--text-muted)]">
              Northmen Construction is based in Stoney Creek and serves
              homeowners throughout Hamilton, Oakville and the greater Toronto
              area. Wherever your project is located, our process stays the
              same: careful planning, clear communication and quality
              craftsmanship.
            </p>
            <ul className="mt-6 space-y-3">
              {["Stoney Creek", "Hamilton", "Oakville", "Greater Toronto Area"].map(
                (area) => (
                  <li key={area} className="flex items-center gap-3 text-[var(--text-dark)]">
                    <MapPin size={18} className="text-[var(--primary-blue)]" />
                    <span className="font-medium">{area}</span>
                  </li>
                )
              )}
            </ul>
          </Reveal>
          <Reveal delay={120} className="rounded-2xl bg-[var(--navy)] p-10 text-center text-white">
            <h3 className="text-2xl font-bold">Have a Project in Mind?</h3>
            <p className="mt-3 text-white/70">
              Contact us today for a free, no-obligation estimate on your next
              project.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-block rounded-full bg-[var(--primary-blue)] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--blue-dark)]"
            >
              Get a Free Quote
            </Link>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
