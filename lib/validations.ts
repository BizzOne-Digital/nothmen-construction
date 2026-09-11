import { z } from "zod";

export const PROJECT_TYPES = [
  "Full Home Remodeling",
  "Window & Structural Work",
  "Custom Decks & Patios",
  "Pergolas & Outdoor Structures",
  "Exterior Siding & Fencing",
  "Other",
] as const;

export const CONTACT_METHODS = ["Email", "Phone", "Text"] as const;

export const BUDGET_RANGES = [
  "Under $10,000",
  "$10,000 - $25,000",
  "$25,000 - $50,000",
  "$50,000 - $100,000",
  "$100,000+",
  "Not sure yet",
] as const;

export const contactFormSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name").max(120),
  email: z.string().trim().email("Please enter a valid email address").max(200),
  phone: z.string().trim().min(7, "Please enter a valid phone number").max(30),
  city: z.string().trim().min(2, "Please enter your city").max(100),
  projectType: z.enum(PROJECT_TYPES),
  projectDetails: z.string().trim().min(10, "Please tell us a bit more").max(3000),
  preferredContactMethod: z.enum(CONTACT_METHODS),
  message: z.string().trim().max(3000).optional().default(""),
  budgetRange: z.enum(BUDGET_RANGES).optional(),
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;

export const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1),
});

export const serviceSchema = z.object({
  title: z.string().trim().min(2).max(150),
  slug: z.string().trim().min(2).max(150),
  shortDescription: z.string().trim().min(2).max(300),
  description: z.string().trim().min(2).max(5000),
  bullets: z.array(z.string().trim().min(1)).default([]),
  imageUrl: z.string().trim().max(500).optional().default(""),
  sortOrder: z.number().int().default(0),
  published: z.boolean().default(true),
});

export const projectSchema = z.object({
  title: z.string().trim().min(2).max(150),
  slug: z.string().trim().min(2).max(150),
  category: z.string().trim().min(2).max(100),
  location: z.string().trim().max(150).optional().default(""),
  description: z.string().trim().max(5000).optional().default(""),
  coverImageUrl: z.string().trim().max(500).optional().default(""),
  galleryImageUrls: z.array(z.string().trim()).default([]),
  date: z.string().optional(),
  featured: z.boolean().default(false),
  published: z.boolean().default(true),
  sortOrder: z.number().int().default(0),
  isRepresentativeImage: z.boolean().default(true),
});

export const teamMemberSchema = z.object({
  name: z.string().trim().min(2).max(150),
  role: z.string().trim().min(2).max(150),
  bio: z.string().trim().max(2000).optional().default(""),
  photoUrl: z.string().trim().max(500).optional().default(""),
  sortOrder: z.number().int().default(0),
  active: z.boolean().default(true),
});

export const testimonialSchema = z.object({
  name: z.string().trim().min(2).max(150),
  location: z.string().trim().max(150).optional().default(""),
  quote: z.string().trim().min(2).max(2000),
  rating: z.number().int().min(1).max(5).default(5),
  photoUrl: z.string().trim().max(500).optional().default(""),
  published: z.boolean().default(true),
  sortOrder: z.number().int().default(0),
  isDemoData: z.boolean().default(true),
});

export const faqSchema = z.object({
  question: z.string().trim().min(2).max(300),
  answer: z.string().trim().min(2).max(3000),
  sortOrder: z.number().int().default(0),
  published: z.boolean().default(true),
});

export const leadUpdateSchema = z.object({
  status: z.enum(["New", "Contacted", "Quoted", "In Progress", "Closed", "Archived"]),
  internalNotes: z.string().trim().max(5000).optional().default(""),
});

export const siteSettingsSchema = z.object({
  businessName: z.string().trim().min(2).max(200),
  tagline: z.string().trim().max(200).optional().default(""),
  logoUrl: z.string().trim().max(500).optional().default(""),
  email: z.string().trim().email(),
  phone: z.string().trim().min(7).max(30),
  address: z.string().trim().max(300),
  serviceAreas: z.array(z.string().trim()).default([]),
  socialLinks: z
    .object({
      facebook: z.string().trim().max(300).optional().default(""),
      instagram: z.string().trim().max(300).optional().default(""),
      linkedin: z.string().trim().max(300).optional().default(""),
    })
    .default({ facebook: "", instagram: "", linkedin: "" }),
  seniorDiscountEnabled: z.boolean().default(true),
  seniorDiscountText: z.string().trim().max(500),
  ctaPrimaryLabel: z.string().trim().max(100),
  ctaSecondaryLabel: z.string().trim().max(100),
  seoDefaultTitle: z.string().trim().max(200),
  seoDefaultDescription: z.string().trim().max(500),
});
