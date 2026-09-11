import type { ReactNode } from "react";
import AdminSidebar from "@/components/admin/AdminSidebar";

export default function AdminShell({
  children,
  adminName,
  title,
  description,
}: {
  children: ReactNode;
  adminName: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="flex min-h-screen bg-[var(--off-white)]">
      <AdminSidebar adminName={adminName} />
      <div className="flex-1 overflow-x-hidden">
        <header className="border-b border-[var(--light-gray)] bg-white px-8 py-6">
          <h1 className="text-2xl font-bold text-[var(--text-dark)]">{title}</h1>
          {description && <p className="mt-1 text-sm text-[var(--text-muted)]">{description}</p>}
        </header>
        <main className="p-8">{children}</main>
      </div>
    </div>
  );
}
