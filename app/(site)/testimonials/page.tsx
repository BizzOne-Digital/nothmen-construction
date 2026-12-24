import type { Metadata } from "next";
import { Star } from "lucide-react";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import BreadcrumbJsonLd from "@/components/ui/BreadcrumbJsonLd";
import { getPublishedTestimonials } from "@/lib/data";
import { DEMO_TESTIMONIALS, GOOGLE_REVIEW_URL } from "@/lib/constants";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Testimonials",
  description:
    "See what homeowners across Stoney Creek, Hamilton, Oakville and the GTA say about working with Northmen Construction.",
  alternates: { canonical: "/testimonials" },
};

export default async function TestimonialsPage() {
  const dbTestimonials = await getPublishedTestimonials();
  const testimonials =
    dbTestimonials.length > 0
      ? dbTestimonials
      : DEMO_TESTIMONIALS.map((t, i) => ({ ...t, _id: `demo-${i}` }));

  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Testimonials", path: "/testimonials" }]} />
      <section className="bg-[var(--navy)] py-20 text-white">
        <Container>
          <Reveal className="max-w-3xl">
            <Eyebrow light>Client Feedback</Eyebrow>
            <h1 className="mt-3 text-4xl font-bold sm:text-5xl">Testimonials</h1>
            <p className="mt-5 text-white/70">
              The following are demo / placeholder testimonials used to
              illustrate this page. Real client testimonials are managed from
              the admin dashboard.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal
                key={"_id" in t ? String(t._id) : i}
                delay={i * 80}
                className="card-lift h-full rounded-2xl border border-[var(--light-gray)] bg-white p-6"
              >
                <div className="flex gap-1 text-[var(--primary-blue)]">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      size={16}
                      fill={idx < t.rating ? "currentColor" : "none"}
                    />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[var(--text-dark)]">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-5">
                  <p className="text-sm font-bold text-[var(--text-dark)]">{t.name}</p>
                  <p className="text-xs text-[var(--text-muted)]">{t.location}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 text-center">
          <a
            href={GOOGLE_REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--primary-blue)] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--blue-dark)]"
          >
            <Star size={16} fill="currentColor" />
            Leave Us a Google Review
          </a>
        </div>
        </Container>
      </section>
    </>
  );
}
