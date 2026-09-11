import { HardHat, ShieldCheck, ClipboardCheck, PiggyBank } from "lucide-react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

const ITEMS = [
  { icon: HardHat, label: "Professional Craftsmanship" },
  { icon: ShieldCheck, label: "Reliable Service" },
  { icon: ClipboardCheck, label: "Free Estimates" },
  { icon: PiggyBank, label: "Senior Discount" },
];

export default function TrustStrip() {
  return (
    <section className="border-b border-[var(--light-gray)] bg-[var(--off-white)] py-10">
      <Container>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {ITEMS.map((item, i) => (
            <Reveal key={item.label} delay={i * 80}>
              <div className="flex flex-col items-center gap-3 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[var(--primary-blue)] shadow-sm">
                  <item.icon size={22} />
                </div>
                <span className="text-sm font-semibold text-[var(--text-dark)]">
                  {item.label}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
