import { Star } from "lucide-react";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import { DEMO_TESTIMONIALS, GOOGLE_REVIEW_URL } from "@/lib/constants";
import type { ITestimonial } from "@/models/Testimonial";

export default function TestimonialsSection({
  testimonials,
}: {
  testimonials: ITestimonial[];
}) {
  const items =
    testimonials.length > 0
      ? testimonials.slice(0, 3)
      : DEMO_TESTIMONIALS.slice(0, 3).map((t, i) => ({ ...t, _id: `demo-${i}` }));

  return (
    <section className="py-24">
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>Client Feedback</Eyebrow>
          <h2 className="mt-3 text-3xl font-bold text-[var(--text-dark)] sm:text-4xl">
            What Homeowners Say
          </h2>
          <p className="mt-3 text-sm text-[var(--text-muted)]">
            Demo / placeholder testimonials shown for illustration — manage
            real client feedback from the admin dashboard.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map((t, i) => (
            <Reveal
              key={"_id" in t ? String(t._id) : i}
              delay={i * 100}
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
  );
}
