import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import ToastProvider from "@/components/ui/ToastProvider";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

const font = Plus_Jakarta_Sans({
  variable: "--font-app",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Northmen Construction | Home Renovations in Hamilton & Oakville",
    template: "%s | Northmen Construction",
  },
  description:
    "Northmen Construction delivers premium home remodeling, decks, pergolas, siding and fencing across Stoney Creek, Hamilton, Oakville and the GTA.",
  openGraph: {
    type: "website",
    siteName: "Northmen Construction",
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: "Northmen Construction",
  image: `${siteUrl}/branding/logo.png`,
  telephone: "+1-647-770-6767",
  email: "northmen.reno@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Stoney Creek",
    addressRegion: "ON",
    addressCountry: "CA",
  },
  areaServed: ["Stoney Creek", "Hamilton", "Oakville", "Greater Toronto Area"],
  url: siteUrl,
  priceRange: "$$",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${font.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-[var(--text-dark)]">
        <Script
          id="local-business-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        {children}
        <ToastProvider />
      </body>
    </html>
  );
}
