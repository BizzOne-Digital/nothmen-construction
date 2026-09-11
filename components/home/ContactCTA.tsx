import Link from "next/link";
import { Phone, Mail } from "lucide-react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

export default function ContactCTA() {
  return (
    <section className="bg-[var(--background-dark)] py-24 text-white">
      <Container className="text-center">
        <Reveal>
          <h2 className="mx-auto max-w-2xl text-3xl font-bold sm:text-4xl">
            Ready to Start Your Next Renovation?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/65">
            Reach out today for a free, no-obligation estimate. Northmen
            Construction proudly serves Stoney Creek, Hamilton, Oakville and
            the greater GTA.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="rounded-full bg-[var(--primary-blue)] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--blue-dark)]"
            >
              Get a Free Quote
            </Link>
            <a
              href="tel:+16477706767"
              className="flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              <Phone size={16} /> (647) 770-6767
            </a>
            <a
              href="mailto:northmen.reno@gmail.com"
              className="flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              <Mail size={16} /> Email Us
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
