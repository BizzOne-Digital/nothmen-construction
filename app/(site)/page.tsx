import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import TrustStrip from "@/components/home/TrustStrip";
import ServicesSection from "@/components/home/ServicesSection";
import WhyChoose from "@/components/home/WhyChoose";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import SeniorDiscountBanner from "@/components/home/SeniorDiscountBanner";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import ContactCTA from "@/components/home/ContactCTA";
import {
  getPublishedServices,
  getFeaturedProjects,
  getPublishedTestimonials,
  getSiteSettings,
} from "@/lib/data";
import { connectToDatabase } from "@/lib/mongodb";
import { PageContent } from "@/models/PageContent";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Home Renovations in Stoney Creek, Hamilton & Oakville",
  description:
    "Northmen Construction builds premium home renovations, decks, pergolas, siding and fencing across Stoney Creek, Hamilton, Oakville and the GTA. Free estimates.",
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const [services, projects, testimonials, settings] = await Promise.all([
    getPublishedServices(),
    getFeaturedProjects(),
    getPublishedTestimonials(),
    getSiteSettings(),
  ]);

  const conn = await connectToDatabase();
  const heroContent = conn
    ? await PageContent.findOne({ page: "home", section: "hero" }).lean<{
        data?: {
          eyebrow?: string;
          heading?: string;
          headingHighlight?: string;
          subheading?: string;
          image?: string;
        };
      }>()
    : null;

  return (
    <>
      <Hero
        eyebrow={heroContent?.data?.eyebrow}
        heading={heroContent?.data?.heading}
        headingHighlight={heroContent?.data?.headingHighlight}
        subheading={heroContent?.data?.subheading}
        image={heroContent?.data?.image}
      />
      <TrustStrip />
      <ServicesSection services={services} />
      <WhyChoose />
      <FeaturedProjects projects={projects} />
      <SeniorDiscountBanner text={settings?.seniorDiscountText} />
      <TestimonialsSection testimonials={testimonials} />
      <ContactCTA />
    </>
  );
}
