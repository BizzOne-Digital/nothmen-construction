import Image from "next/image";
import Link from "next/link";
import Eyebrow from "@/components/ui/Eyebrow";
import Container from "@/components/ui/Container";

export default function Hero({
  eyebrow = "RENOVATE • BUILD • ENJOY",
  heading = "Premium Living & Home Transformations",
  headingHighlight = "Built to Last.",
  subheading = "Northmen Construction plans and builds full home renovations, decks, pergolas, siding and fencing for homeowners across Stoney Creek, Hamilton, Oakville and the GTA — with craftsmanship you can count on for years to come.",
  image = "/hero.png",
}: {
  eyebrow?: string;
  heading?: string;
  headingHighlight?: string;
  subheading?: string;
  image?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-[var(--background-dark)]">
      <div className="absolute inset-0">
        <Image
          src={image}
          alt="Premium renovated home interior by Northmen Construction"
          fill
          priority
          unoptimized={image.startsWith("/api/uploads/")}
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--background-dark)] via-[var(--background-dark)]/70 via-45% to-transparent to-70%" />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--background-dark)]/50 to-transparent to-40%" />
      </div>

      <Container className="relative py-28 sm:py-36 lg:py-44">
        <div className="max-w-2xl animate-fade-up">
          <Eyebrow light>{eyebrow}</Eyebrow>
          <h1 className="mt-5 text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            {heading}{" "}
            <span className="text-[var(--blue-light)]">{headingHighlight}</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
            {subheading}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="rounded-full bg-[var(--primary-blue)] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--blue-dark)]"
            >
              Get a Free Quote
            </Link>
            <Link
              href="/services"
              className="rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
