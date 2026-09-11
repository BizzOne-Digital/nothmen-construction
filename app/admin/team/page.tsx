import { requireAdminOrRedirect } from "@/lib/session";
import { connectToDatabase } from "@/lib/mongodb";
import { TeamMember } from "@/models/TeamMember";
import AdminShell from "@/components/admin/AdminShell";
import CrudManager, { type FieldConfig } from "@/components/admin/CrudManager";

export const dynamic = "force-dynamic";

const fields: FieldConfig[] = [
  { name: "name", label: "Name", type: "text", required: true },
  { name: "role", label: "Role / Title", type: "text" },
  { name: "bio", label: "Bio", type: "textarea" },
  { name: "photoUrl", label: "Photo", type: "image", imageFolder: "products" },
  { name: "sortOrder", label: "Sort Order", type: "number" },
  { name: "active", label: "Active (shown on site)", type: "boolean" },
];

export default async function AdminTeamPage() {
  const admin = await requireAdminOrRedirect();
  const conn = await connectToDatabase();
  const items = conn ? JSON.parse(JSON.stringify(await TeamMember.find({}).sort({ sortOrder: 1 }))) : [];

  return (
    <AdminShell adminName={admin.name} title="Team" description="Manage team members shown on the Our Team page.">
      <CrudManager
        apiBase="/api/admin/team"
        fields={fields}
        initialItems={items}
        publishField="active"
        titleField="name"
        emptyLabel="team member"
      />
    </AdminShell>
  );
}
