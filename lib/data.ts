import { connectToDatabase } from "@/lib/mongodb";
import { Service, type IService } from "@/models/Service";
import { Project, type IProject } from "@/models/Project";
import { TeamMember, type ITeamMember } from "@/models/TeamMember";
import { Testimonial, type ITestimonial } from "@/models/Testimonial";
import { FAQ, type IFAQ } from "@/models/FAQ";
import { SiteSettings, type ISiteSettings } from "@/models/SiteSettings";

/**
 * All helpers below are defensive about the database being unavailable
 * (e.g. no MONGODB_URI configured, or a connection failure). In that case
 * they resolve to an empty array / null rather than throwing, so pages can
 * render sensible fallback content instead of crashing.
 */

export async function getPublishedServices(): Promise<IService[]> {
  const conn = await connectToDatabase();
  if (!conn) return [];
  return Service.find({ published: true }).sort({ sortOrder: 1 }).lean<IService[]>();
}

export async function getAllServices(): Promise<IService[]> {
  const conn = await connectToDatabase();
  if (!conn) return [];
  return Service.find({}).sort({ sortOrder: 1 }).lean<IService[]>();
}

export async function getPublishedProjects(): Promise<IProject[]> {
  const conn = await connectToDatabase();
  if (!conn) return [];
  return Project.find({ published: true }).sort({ sortOrder: 1, date: -1 }).lean<IProject[]>();
}

export async function getFeaturedProjects(): Promise<IProject[]> {
  const conn = await connectToDatabase();
  if (!conn) return [];
  return Project.find({ published: true, featured: true })
    .sort({ sortOrder: 1, date: -1 })
    .lean<IProject[]>();
}

export async function getAllProjects(): Promise<IProject[]> {
  const conn = await connectToDatabase();
  if (!conn) return [];
  return Project.find({}).sort({ sortOrder: 1, date: -1 }).lean<IProject[]>();
}

export async function getActiveTeamMembers(): Promise<ITeamMember[]> {
  const conn = await connectToDatabase();
  if (!conn) return [];
  return TeamMember.find({ active: true }).sort({ sortOrder: 1 }).lean<ITeamMember[]>();
}

export async function getAllTeamMembers(): Promise<ITeamMember[]> {
  const conn = await connectToDatabase();
  if (!conn) return [];
  return TeamMember.find({}).sort({ sortOrder: 1 }).lean<ITeamMember[]>();
}

export async function getPublishedTestimonials(): Promise<ITestimonial[]> {
  const conn = await connectToDatabase();
  if (!conn) return [];
  return Testimonial.find({ published: true }).sort({ sortOrder: 1 }).lean<ITestimonial[]>();
}

export async function getAllTestimonials(): Promise<ITestimonial[]> {
  const conn = await connectToDatabase();
  if (!conn) return [];
  return Testimonial.find({}).sort({ sortOrder: 1 }).lean<ITestimonial[]>();
}

export async function getPublishedFAQs(): Promise<IFAQ[]> {
  const conn = await connectToDatabase();
  if (!conn) return [];
  return FAQ.find({ published: true }).sort({ sortOrder: 1 }).lean<IFAQ[]>();
}

export async function getAllFAQs(): Promise<IFAQ[]> {
  const conn = await connectToDatabase();
  if (!conn) return [];
  return FAQ.find({}).sort({ sortOrder: 1 }).lean<IFAQ[]>();
}

export async function getSiteSettings(): Promise<ISiteSettings | null> {
  const conn = await connectToDatabase();
  if (!conn) return null;
  const settings = await SiteSettings.findOne({}).lean<ISiteSettings>();
  return settings ?? null;
}
