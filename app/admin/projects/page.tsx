import { requireAdminOrRedirect } from "@/lib/session";
import { connectToDatabase } from "@/lib/mongodb";
import { Project } from "@/models/Project";
import AdminShell from "@/components/admin/AdminShell";
import CrudManager, { type FieldConfig } from "@/components/admin/CrudManager";

export const dynamic = "force-dynamic";

const fields: FieldConfig[] = [
  { name: "title", label: "Title", type: "text", required: true },
  { name: "slug", label: "Slug", type: "text", required: true },
  { name: "category", label: "Category", type: "text" },
  { name: "location", label: "Location", type: "text" },
  { name: "description", label: "Description", type: "textarea" },
  { name: "coverImageUrl", label: "Cover Image", type: "image", imageFolder: "gallery" },
  { name: "sortOrder", label: "Sort Order", type: "number" },
  { name: "featured", label: "Featured on Homepage", type: "boolean" },
  { name: "isRepresentativeImage", label: "Representative Image (not an actual completed project photo)", type: "boolean" },
  { name: "published", label: "Published", type: "boolean" },
];

export default async function AdminProjectsPage() {
  const admin = await requireAdminOrRedirect();
  const conn = await connectToDatabase();
  const items = conn ? JSON.parse(JSON.stringify(await Project.find({}).sort({ sortOrder: 1 }))) : [];

  return (
    <AdminShell adminName={admin.name} title="Projects" description="Manage the project inspiration gallery shown on your site.">
      <CrudManager
        apiBase="/api/admin/projects"
        fields={fields}
        initialItems={items}
        publishField="published"
        emptyLabel="project"
      />
    </AdminShell>
  );
}
