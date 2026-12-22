"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/our-team", label: "Our Team" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Closing the mobile menu on navigation intentionally synchronizes local
  // UI state with the router — not a cascading-render bug.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "bg-[var(--navy)]/95 backdrop-blur shadow-lg"
          : "bg-[var(--navy)]"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center">
          <Image
            src="/logo.png"
            alt="Northmen Construction"
            width={200}
            height={48}
            priority
            className="h-10 w-auto sm:h-11"
          />
          <span className="ml-2 hidden text-lg font-bold tracking-tight text-white sm:inline">
            Northmen
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "link-underline text-sm font-medium text-white/80 transition-colors hover:text-white",
                pathname === link.href && "text-white"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href="tel:+16477706767"
            className="flex items-center gap-2 text-sm font-semibold text-white"
          >
            <Phone size={16} className="text-[var(--blue-light)]" />
            (647) 770-6767
          </a>
          <Link
            href="/contact"
            className="rounded-full bg-[var(--primary-blue)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--blue-dark)]"
          >
            Get a Free Quote
          </Link>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          className="text-white lg:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      <div
        className={cn(
          "overflow-hidden bg-[var(--navy)] transition-[max-height] duration-300 ease-in-out lg:hidden",
          open ? "max-h-[520px]" : "max-h-0"
        )}
      >
        <nav className="flex flex-col gap-1 px-4 pb-6 pt-2">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-lg px-3 py-3 text-base font-medium text-white/85 transition-colors hover:bg-white/5 hover:text-white",
                pathname === link.href && "bg-white/5 text-white"
              )}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="mt-3 rounded-full bg-[var(--primary-blue)] px-5 py-3 text-center text-sm font-semibold text-white"
          >
            Get a Free Quote
          </Link>
        </nav>
      </div>
    </header>
  );
}
