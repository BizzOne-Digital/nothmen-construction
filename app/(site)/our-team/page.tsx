import type { Metadata } from "next";
import Image from "next/image";
import { Users, HardHat, Award } from "lucide-react";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import BreadcrumbJsonLd from "@/components/ui/BreadcrumbJsonLd";
import { getActiveTeamMembers } from "@/lib/data";
import { resolveImageSrc } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the people behind Northmen Construction's renovation projects across Stoney Creek, Hamilton, Oakville and the GTA.",
  alternates: { canonical: "/our-team" },
};

const VALUE_PILLARS = [
  {
    icon: HardHat,
    title: "Skilled Trades",
    body: "Every project is staffed by experienced tradespeople who take pride in precise, durable work.",
  },
  {
    icon: Users,
    title: "One Point of Contact",
    body: "You work with a dedicated project lead from estimate to final walkthrough — no confusion about who's in charge.",
  },
  {
    icon: Award,
    title: "Accountability at Every Step",
    body: "We stand behind our work with clear warranties and a team that's easy to reach when you need us.",
  },
];

export default async function OurTeamPage() {
  const team = await getActiveTeamMembers();

  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Our Team", path: "/our-team" }]} />
      <section className="bg-[var(--navy)] py-20 text-white">
        <Container>
          <Reveal className="max-w-3xl">
            <Eyebrow light>The People Behind Northmen</Eyebrow>
            <h1 className="mt-3 text-4xl font-bold sm:text-5xl">Our Team</h1>
            <p className="mt-5 text-white/70">
              A dedicated crew of tradespeople and project managers focused on
              delivering renovations you&apos;ll be proud of.
            </p>
          </Reveal>
        </Container>
      </section>

      {team.length > 0 ? (
        <section className="py-20">
          <Container>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {team.map((member, i) => (
                <Reveal
                  key={String(member._id)}
                  delay={i * 90}
                  className="card-lift overflow-hidden rounded-2xl border border-[var(--light-gray)] bg-white"
                >
                  <div className="img-zoom relative h-72 w-full">
                    <Image
                      src={resolveImageSrc(member.photoUrl)}
                      alt={member.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 400px"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-[var(--text-dark)]">
                      {member.name}
                    </h3>
                    <p className="text-sm font-medium text-[var(--primary-blue)]">
                      {member.role}
                    </p>
                    {member.bio && (
                      <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                        {member.bio}
                      </p>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      ) : (
        <section className="py-20">
          <Container>
            <Reveal className="mx-auto max-w-2xl text-center">
              <Eyebrow>Our Approach</Eyebrow>
              <h2 className="mt-3 text-3xl font-bold text-[var(--text-dark)]">
                A Team Built Around Quality &amp; Communication
              </h2>
              <p className="mt-4 text-[var(--text-muted)]">
                We&apos;re growing our public team profiles — in the meantime,
                here&apos;s what every homeowner can expect from whoever shows
                up at their door.
              </p>
            </Reveal>
            <div className="mt-12 grid gap-8 sm:grid-cols-3">
              {VALUE_PILLARS.map((pillar, i) => (
                <Reveal
                  key={pillar.title}
                  delay={i * 100}
                  className="card-lift rounded-2xl border border-[var(--light-gray)] bg-white p-7 text-center"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--primary-blue)]/10 text-[var(--primary-blue)]">
                    <pillar.icon size={22} />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[var(--text-dark)]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                    {pillar.body}
                  </p>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
