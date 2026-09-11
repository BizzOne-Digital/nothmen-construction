import type { Metadata } from "next";
import Script from "next/script";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import FaqAccordion from "@/components/ui/FaqAccordion";
import { getPublishedFAQs } from "@/lib/data";
import { FAQ_DEFS } from "@/lib/constants";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about Northmen Construction's renovation process, licensing, estimates, timelines and service area across Hamilton, Oakville and the GTA.",
  alternates: { canonical: "/faq" },
};

export default async function FaqPage() {
  const dbFaqs = await getPublishedFAQs();
  const faqs =
    dbFaqs.length > 0
      ? dbFaqs.map((f) => ({ question: f.question, answer: f.answer }))
      : FAQ_DEFS;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "/" },
      { "@type": "ListItem", position: 2, name: "FAQ", item: "/faq" },
    ],
  };

  return (
    <>
      <Script
        id="faq-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Script
        id="faq-breadcrumb-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="bg-[var(--navy)] py-20 text-white">
        <Container>
          <Reveal className="max-w-3xl">
            <Eyebrow light>Got Questions?</Eyebrow>
            <h1 className="mt-3 text-4xl font-bold sm:text-5xl">
              Frequently Asked Questions
            </h1>
            <p className="mt-5 text-white/70">
              Everything homeowners typically ask before starting a
              renovation with Northmen Construction.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="py-20">
        <Container className="max-w-3xl">
          <Reveal>
            <FaqAccordion items={faqs} />
          </Reveal>
        </Container>
      </section>
    </>
  );
}
