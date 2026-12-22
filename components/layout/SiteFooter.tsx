import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, Globe, AtSign, Link2 } from "lucide-react";

const SERVICES = [
  "Full Home Remodeling",
  "Window & Structural Work",
  "Custom Decks & Patios",
  "Pergolas & Outdoor Structures",
  "Exterior Siding & Fencing",
];

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[var(--background-dark)] text-white/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center">
            <Image
              src="/logo.png"
              alt="Northmen Construction"
              width={200}
              height={48}
              className="h-10 w-auto"
            />
            <span className="ml-2 text-lg font-bold tracking-tight text-white">
              Northmen
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/60">
            Premium home renovations and outdoor living builds across Stoney
            Creek, Hamilton, Oakville and the Greater Toronto Area.
          </p>
          <div className="mt-5 flex gap-4">
            <a href="#" aria-label="Facebook" className="text-white/50 hover:text-white">
              <Globe size={18} />
            </a>
            <a href="#" aria-label="Instagram" className="text-white/50 hover:text-white">
              <AtSign size={18} />
            </a>
            <a href="#" aria-label="LinkedIn" className="text-white/50 hover:text-white">
              <Link2 size={18} />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
            Services
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {SERVICES.map((s) => (
              <li key={s}>
                <Link href="/services" className="link-underline text-white/65 hover:text-white">
                  {s}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
            Company
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/about" className="link-underline text-white/65 hover:text-white">About Us</Link></li>
            <li><Link href="/projects" className="link-underline text-white/65 hover:text-white">Our Projects</Link></li>
            <li><Link href="/our-team" className="link-underline text-white/65 hover:text-white">Our Team</Link></li>
            <li><Link href="/testimonials" className="link-underline text-white/65 hover:text-white">Testimonials</Link></li>
            <li><Link href="/faq" className="link-underline text-white/65 hover:text-white">FAQ</Link></li>
            <li><Link href="/contact" className="link-underline text-white/65 hover:text-white">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
            Get In Touch
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-white/65">
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0 text-[var(--blue-light)]" />
              Stoney Creek, Ontario — serving Hamilton, Oakville & the GTA
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} className="shrink-0 text-[var(--blue-light)]" />
              <a href="tel:+16477706767" className="hover:text-white">+1 647-770-6767</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} className="shrink-0 text-[var(--blue-light)]" />
              <a href="mailto:northmen.reno@gmail.com" className="hover:text-white">
                northmen.reno@gmail.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-white/40 sm:flex-row sm:px-6 lg:px-8">
          <p>© {year} Northmen Construction. All rights reserved.</p>
          <p>Stoney Creek, Ontario · Hamilton · Oakville · GTA</p>
        </div>
      </div>
    </footer>
  );
}
