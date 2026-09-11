import { requireAdminOrRedirect } from "@/lib/session";
import { connectToDatabase } from "@/lib/mongodb";
import { Testimonial } from "@/models/Testimonial";
import AdminShell from "@/components/admin/AdminShell";
import CrudManager, { type FieldConfig } from "@/components/admin/CrudManager";

export const dynamic = "force-dynamic";

const fields: FieldConfig[] = [
  { name: "name", label: "Client Name", type: "text", required: true },
  { name: "location", label: "Location", type: "text" },
  { name: "quote", label: "Quote", type: "textarea" },
  { name: "rating", label: "Rating (1-5)", type: "number" },
  { name: "photoUrl", label: "Photo (optional)", type: "image", imageFolder: "misc" },
  { name: "isDemoData", label: "Demo / Placeholder Data", type: "boolean" },
  { name: "sortOrder", label: "Sort Order", type: "number" },
  { name: "published", label: "Published", type: "boolean" },
];

export default async function AdminTestimonialsPage() {
  const admin = await requireAdminOrRedirect();
  const conn = await connectToDatabase();
  const items = conn ? JSON.parse(JSON.stringify(await Testimonial.find({}).sort({ sortOrder: 1 }))) : [];

  return (
    <AdminShell adminName={admin.name} title="Testimonials" description="Manage client testimonials shown on your site.">
      <CrudManager
        apiBase="/api/admin/testimonials"
        fields={fields}
        initialItems={items}
        publishField="published"
        titleField="name"
        emptyLabel="testimonial"
      />
    </AdminShell>
  );
}
