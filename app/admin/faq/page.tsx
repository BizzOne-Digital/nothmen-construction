import { requireAdminOrRedirect } from "@/lib/session";
import { connectToDatabase } from "@/lib/mongodb";
import { FAQ } from "@/models/FAQ";
import AdminShell from "@/components/admin/AdminShell";
import CrudManager, { type FieldConfig } from "@/components/admin/CrudManager";

export const dynamic = "force-dynamic";

const fields: FieldConfig[] = [
  { name: "question", label: "Question", type: "text", required: true },
  { name: "answer", label: "Answer", type: "textarea" },
  { name: "sortOrder", label: "Sort Order", type: "number" },
  { name: "published", label: "Published", type: "boolean" },
];

export default async function AdminFaqPage() {
  const admin = await requireAdminOrRedirect();
  const conn = await connectToDatabase();
  const items = conn ? JSON.parse(JSON.stringify(await FAQ.find({}).sort({ sortOrder: 1 }))) : [];

  return (
    <AdminShell adminName={admin.name} title="FAQ" description="Manage frequently asked questions shown on the FAQ page.">
      <CrudManager
        apiBase="/api/admin/faq"
        fields={fields}
        initialItems={items}
        publishField="published"
        titleField="question"
        emptyLabel="question"
      />
    </AdminShell>
  );
}
