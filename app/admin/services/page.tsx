import { requireAdminOrRedirect } from "@/lib/session";
import { connectToDatabase } from "@/lib/mongodb";
import { Service } from "@/models/Service";
import AdminShell from "@/components/admin/AdminShell";
import CrudManager, { type FieldConfig } from "@/components/admin/CrudManager";

export const dynamic = "force-dynamic";

const fields: FieldConfig[] = [
  { name: "title", label: "Title", type: "text", required: true },
  { name: "slug", label: "Slug", type: "text", required: true },
  { name: "shortDescription", label: "Short Description", type: "textarea" },
  { name: "description", label: "Full Description", type: "textarea" },
  { name: "bullets", label: "Bullet Points", type: "stringlist" },
  { name: "imageUrl", label: "Image", type: "image", imageFolder: "products" },
  { name: "sortOrder", label: "Sort Order", type: "number" },
  { name: "published", label: "Published", type: "boolean" },
];

export default async function AdminServicesPage() {
  const admin = await requireAdminOrRedirect();
  const conn = await connectToDatabase();
  const items = conn ? JSON.parse(JSON.stringify(await Service.find({}).sort({ sortOrder: 1 }))) : [];

  return (
    <AdminShell adminName={admin.name} title="Services" description="Manage the service categories shown on your site.">
      <CrudManager
        apiBase="/api/admin/services"
        fields={fields}
        initialItems={items}
        publishField="published"
        emptyLabel="service"
      />
    </AdminShell>
  );
}
