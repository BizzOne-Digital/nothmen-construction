import { PiggyBank } from "lucide-react";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

export default function SeniorDiscountBanner({ text }: { text?: string }) {
  const message =
    text ||
    "5% Senior Discount on labor for seniors (65+) looking to upgrade or renovate their homes. Contact us for details.";

  return (
    <section className="bg-[var(--primary-blue)] py-10">
      <Container>
        <Reveal className="flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/15 text-white">
              <PiggyBank size={24} />
            </div>
            <p className="max-w-2xl text-sm font-medium text-white sm:text-base">
              {message}
            </p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[var(--primary-blue)] transition-colors hover:bg-[var(--off-white)]"
          >
            Contact Us
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}
