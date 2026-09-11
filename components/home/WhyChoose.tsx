import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";

const POINTS = [
  "Licensed, insured and locally based in Stoney Creek",
  "Transparent, no-obligation estimates before any work begins",
  "Clear project timelines and consistent communication",
  "Skilled trades and quality materials on every job",
  "Warrantied workmanship you can rely on",
];

export default function WhyChoose() {
  return (
    <section className="bg-[var(--navy)] py-24 text-white">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <Eyebrow light>Why Northmen</Eyebrow>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Why Homeowners Choose Northmen Construction
            </h2>
            <p className="mt-4 text-white/65">
              We treat every project like it&apos;s our own home — with careful
              planning, honest communication and a finish quality that holds
              up long after the crew leaves.
            </p>
            <ul className="mt-8 space-y-4">
              {POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle2
                    size={20}
                    className="mt-0.5 shrink-0 text-[var(--blue-light)]"
                  />
                  <span className="text-white/80">{point}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={150} className="img-zoom relative h-[420px] w-full overflow-hidden rounded-2xl">
            <Image
              src="/home1.png"
              alt="Skilled construction crew reviewing renovation plans"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 600px"
            />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
