import { requireAdminOrRedirect } from "@/lib/session";
import { connectToDatabase } from "@/lib/mongodb";
import { Lead } from "@/models/Lead";
import AdminShell from "@/components/admin/AdminShell";
import LeadsManager from "@/components/admin/LeadsManager";

export const dynamic = "force-dynamic";

export default async function AdminLeadsPage() {
  const admin = await requireAdminOrRedirect();
  const conn = await connectToDatabase();
  const items = conn
    ? JSON.parse(JSON.stringify(await Lead.find({}).sort({ createdAt: -1 })))
    : [];

  return (
    <AdminShell adminName={admin.name} title="Leads" description="Contact form submissions from your website.">
      <LeadsManager initialItems={items} />
    </AdminShell>
  );
}
