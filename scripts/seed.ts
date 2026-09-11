/**
 * Seed script for Northmen Construction.
 *
 * Usage: npm run seed
 * Requires MONGODB_URI, ADMIN_EMAIL, ADMIN_PASSWORD in your environment
 * (loaded automatically from .env.local if present).
 */
import fs from "fs";
import path from "path";
import mongoose from "mongoose";
import { AdminUser } from "../models/AdminUser";
import { SiteSettings } from "../models/SiteSettings";
import { Service } from "../models/Service";
import { FAQ } from "../models/FAQ";
import { Testimonial } from "../models/Testimonial";
import { PageContent } from "../models/PageContent";
import { hashPassword } from "../lib/auth";
import { SERVICE_DEFS, FAQ_DEFS, DEMO_TESTIMONIALS } from "../lib/constants";

function loadEnvLocal() {
  const envPath = path.resolve(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) return;
  const content = fs.readFileSync(envPath, "utf-8");
  for (const line of content.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const idx = trimmed.indexOf("=");
    if (idx === -1) continue;
    const key = trimmed.slice(0, idx).trim();
    let value = trimmed.slice(idx + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = value;
  }
}

async function main() {
  loadEnvLocal();

  const uri = process.env.MONGODB_URI;
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!uri) {
    console.error("MONGODB_URI is not set. Aborting seed.");
    process.exit(1);
  }
  if (!adminEmail || !adminPassword) {
    console.error("ADMIN_EMAIL and ADMIN_PASSWORD must be set. Aborting seed.");
    process.exit(1);
  }

  console.log("Connecting to MongoDB...");
  await mongoose.connect(uri);

  // --- Admin user ---
  const existingAdmin = await AdminUser.findOne({ email: adminEmail.toLowerCase() });
  if (existingAdmin) {
    console.log(`Admin user ${adminEmail} already exists. Skipping creation.`);
  } else {
    const passwordHash = await hashPassword(adminPassword);
    await AdminUser.create({
      email: adminEmail.toLowerCase(),
      passwordHash,
      name: "Tony",
      role: "admin",
    });
    console.log(`Created admin user: ${adminEmail}`);
  }

  // --- Site settings ---
  const existingSettings = await SiteSettings.findOne({});
  if (!existingSettings) {
    await SiteSettings.create({});
    console.log("Created default site settings.");
  } else {
    console.log("Site settings already exist. Skipping.");
  }

  // --- Default homepage hero content ---
  const existingHero = await PageContent.findOne({ page: "home", section: "hero" });
  if (!existingHero) {
    await PageContent.create({
      page: "home",
      section: "hero",
      data: {
        eyebrow: "RENOVATE • BUILD • ENJOY",
        heading: "Premium Living & Home Transformations",
        headingHighlight: "Built to Last.",
        subheading:
          "Northmen Construction plans and builds full home renovations, decks, pergolas, siding and fencing for homeowners across Stoney Creek, Hamilton, Oakville and the GTA — with craftsmanship you can count on for years to come.",
      },
    });
    console.log("Created default homepage hero content.");
  } else {
    console.log("Homepage hero content already exists. Skipping.");
  }

  // --- Services ---
  const serviceCount = await Service.countDocuments({});
  if (serviceCount === 0) {
    await Service.insertMany(
      SERVICE_DEFS.map((s, i) => ({
        title: s.title,
        slug: s.slug,
        shortDescription: s.shortDescription,
        description: s.description,
        bullets: s.bullets,
        imageUrl: s.image,
        sortOrder: i,
        published: true,
      }))
    );
    console.log(`Seeded ${SERVICE_DEFS.length} services.`);
  } else {
    console.log("Services already exist. Skipping.");
  }

  // --- FAQ ---
  const faqCount = await FAQ.countDocuments({});
  if (faqCount === 0) {
    await FAQ.insertMany(
      FAQ_DEFS.map((f, i) => ({
        question: f.question,
        answer: f.answer,
        sortOrder: i,
        published: true,
      }))
    );
    console.log(`Seeded ${FAQ_DEFS.length} FAQs.`);
  } else {
    console.log("FAQs already exist. Skipping.");
  }

  // --- Demo testimonials (clearly marked isDemoData) ---
  const testimonialCount = await Testimonial.countDocuments({});
  if (testimonialCount === 0) {
    await Testimonial.insertMany(
      DEMO_TESTIMONIALS.map((t, i) => ({
        name: t.name,
        location: t.location,
        quote: t.quote,
        rating: t.rating,
        photoUrl: "",
        published: true,
        sortOrder: i,
        isDemoData: true,
      }))
    );
    console.log(`Seeded ${DEMO_TESTIMONIALS.length} demo testimonials.`);
  } else {
    console.log("Testimonials already exist. Skipping.");
  }

  console.log("\nSeed complete. No fake team members or projects were seeded.");
  console.log("Log in at /admin/login with the ADMIN_EMAIL / ADMIN_PASSWORD you configured.");

  await mongoose.disconnect();
  process.exit(0);
}

main().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
