import Link from "next/link";
import { Inbox, Wrench, Images, Users, MessageSquareQuote, Sparkles } from "lucide-react";
import { requireAdminOrRedirect } from "@/lib/session";
import { connectToDatabase } from "@/lib/mongodb";
import { Lead } from "@/models/Lead";
import { Service } from "@/models/Service";
import { Project } from "@/models/Project";
import { TeamMember } from "@/models/TeamMember";
import { Testimonial } from "@/models/Testimonial";
import AdminShell from "@/components/admin/AdminShell";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const admin = await requireAdminOrRedirect();
  const conn = await connectToDatabase();

  const stats = conn
    ? await Promise.all([
        Lead.countDocuments({}),
        Lead.countDocuments({ status: "New" }),
        Service.countDocuments({}),
        Project.countDocuments({}),
        TeamMember.countDocuments({}),
        Testimonial.countDocuments({}),
      ])
    : [0, 0, 0, 0, 0, 0];

  const [totalLeads, newLeads, services, projects, team, testimonials] = stats;

  const cards = [
    { label: "Total Leads", value: totalLeads, icon: Inbox, href: "/admin/leads" },
    { label: "New Leads", value: newLeads, icon: Sparkles, href: "/admin/leads" },
    { label: "Services", value: services, icon: Wrench, href: "/admin/services" },
    { label: "Projects", value: projects, icon: Images, href: "/admin/projects" },
    { label: "Team Members", value: team, icon: Users, href: "/admin/team" },
    {
      label: "Testimonials",
      value: testimonials,
      icon: MessageSquareQuote,
      href: "/admin/testimonials",
    },
  ];

  return (
    <AdminShell
      adminName={admin.name}
      title="Dashboard"
      description="An overview of your site's content and incoming leads."
    >
      {!conn && (
        <div className="mb-6 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-800">
          No database connection is currently configured (MONGODB_URI). Stats
          below are showing as zero until a connection is available.
        </div>
      )}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="card-lift rounded-2xl border border-[var(--light-gray)] bg-white p-6"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-[var(--text-muted)]">
                {card.label}
              </span>
              <card.icon size={20} className="text-[var(--primary-blue)]" />
            </div>
            <p className="mt-3 text-3xl font-bold text-[var(--text-dark)]">{card.value}</p>
          </Link>
        ))}
      </div>
    </AdminShell>
  );
}
