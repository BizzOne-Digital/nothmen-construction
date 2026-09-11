import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import ContactForm from "@/components/forms/ContactForm";
import BreadcrumbJsonLd from "@/components/ui/BreadcrumbJsonLd";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Northmen Construction for a free, no-obligation renovation estimate. Serving Stoney Creek, Hamilton, Oakville and the GTA.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]} />
      <section className="bg-[var(--navy)] py-20 text-white">
        <Container>
          <Reveal className="max-w-3xl">
            <Eyebrow light>Let&apos;s Talk</Eyebrow>
            <h1 className="mt-3 text-4xl font-bold sm:text-5xl">
              Get Your Free, No-Obligation Estimate
            </h1>
            <p className="mt-5 text-white/70">
              Tell us about your project and a member of our team will follow
              up to schedule your free estimate.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="py-20">
        <Container className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <Reveal className="rounded-2xl border border-[var(--light-gray)] bg-white p-6 sm:p-8">
            <ContactForm />
          </Reveal>

          <Reveal delay={120} className="space-y-6">
            <div className="rounded-2xl bg-[var(--off-white)] p-7">
              <h3 className="text-lg font-bold text-[var(--text-dark)]">
                Contact Information
              </h3>
              <ul className="mt-5 space-y-4 text-sm text-[var(--text-muted)]">
                <li className="flex items-center gap-3">
                  <Phone size={18} className="shrink-0 text-[var(--primary-blue)]" />
                  <a href="tel:+16477706767" className="hover:text-[var(--text-dark)]">
                    +1 647-770-6767
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail size={18} className="shrink-0 text-[var(--primary-blue)]" />
                  <a
                    href="mailto:northmen.reno@gmail.com"
                    className="hover:text-[var(--text-dark)]"
                  >
                    northmen.reno@gmail.com
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin size={18} className="mt-0.5 shrink-0 text-[var(--primary-blue)]" />
                  Stoney Creek, Ontario — serving Hamilton, Oakville &amp; the GTA
                </li>
                <li className="flex items-start gap-3">
                  <Clock size={18} className="mt-0.5 shrink-0 text-[var(--primary-blue)]" />
                  Mon - Sat, 8:00 AM - 6:00 PM
                </li>
              </ul>
            </div>

            <div className="rounded-2xl bg-[var(--primary-blue)] p-7 text-white">
              <h3 className="text-lg font-bold">Prefer to Call?</h3>
              <p className="mt-2 text-sm text-white/80">
                Speak with Tony directly for a fast response on your project.
              </p>
              <a
                href="tel:+16477706767"
                className="mt-4 inline-block rounded-full bg-white px-6 py-3 text-sm font-semibold text-[var(--primary-blue)]"
              >
                Call (647) 770-6767
              </a>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
