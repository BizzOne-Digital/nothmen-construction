"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { Trash2, ChevronDown, ChevronUp } from "lucide-react";
import { formatDate } from "@/lib/utils";

const STATUSES = ["New", "Contacted", "Quoted", "In Progress", "Closed", "Archived"] as const;

interface LeadItem {
  _id: string;
  fullName: string;
  email: string;
  phone: string;
  city: string;
  projectType: string;
  projectDetails: string;
  preferredContactMethod: string;
  message: string;
  budgetRange?: string;
  status: (typeof STATUSES)[number];
  internalNotes: string;
  createdAt: string;
}

const STATUS_COLORS: Record<string, string> = {
  New: "bg-blue-100 text-blue-700",
  Contacted: "bg-amber-100 text-amber-700",
  Quoted: "bg-purple-100 text-purple-700",
  "In Progress": "bg-cyan-100 text-cyan-700",
  Closed: "bg-green-100 text-green-700",
  Archived: "bg-gray-100 text-gray-500",
};

export default function LeadsManager({ initialItems }: { initialItems: LeadItem[] }) {
  const [items, setItems] = useState<LeadItem[]>(initialItems);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [notesDraft, setNotesDraft] = useState<Record<string, string>>({});

  const updateStatus = async (id: string, status: string) => {
    const res = await fetch(`/api/admin/leads/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    const json = await res.json();
    if (!res.ok) {
      toast.error(json.error || "Failed to update status.");
      return;
    }
    setItems((prev) => prev.map((it) => (it._id === id ? json.item : it)));
    toast.success("Status updated.");
  };

  const saveNotes = async (id: string) => {
    const internalNotes = notesDraft[id] ?? "";
    const res = await fetch(`/api/admin/leads/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ internalNotes }),
    });
    const json = await res.json();
    if (!res.ok) {
      toast.error(json.error || "Failed to save notes.");
      return;
    }
    setItems((prev) => prev.map((it) => (it._id === id ? json.item : it)));
    toast.success("Notes saved.");
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this lead permanently?")) return;
    const res = await fetch(`/api/admin/leads/${id}`, { method: "DELETE" });
    if (!res.ok) {
      toast.error("Failed to delete.");
      return;
    }
    setItems((prev) => prev.filter((it) => it._id !== id));
    toast.success("Lead deleted.");
  };

  if (items.length === 0) {
    return (
      <div className="rounded-xl border border-[var(--light-gray)] bg-white p-10 text-center text-[var(--text-muted)]">
        No leads yet. Submissions from the contact form will appear here.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {items.map((lead) => {
        const isOpen = expanded === lead._id;
        return (
          <div key={lead._id} className="rounded-xl border border-[var(--light-gray)] bg-white">
            <button
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              onClick={() => setExpanded(isOpen ? null : lead._id)}
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-semibold text-[var(--text-dark)]">{lead.fullName}</span>
                <span className="text-sm text-[var(--text-muted)]">{lead.projectType}</span>
                <span className="text-xs text-[var(--text-muted)]">{formatDate(lead.createdAt)}</span>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${STATUS_COLORS[lead.status]}`}>
                  {lead.status}
                </span>
              </div>
              {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </button>

            {isOpen && (
              <div className="border-t border-[var(--light-gray)] px-5 py-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold uppercase text-[var(--text-muted)]">Email</p>
                    <a href={`mailto:${lead.email}`} className="text-sm text-[var(--primary-blue)]">{lead.email}</a>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase text-[var(--text-muted)]">Phone</p>
                    <a href={`tel:${lead.phone}`} className="text-sm text-[var(--primary-blue)]">{lead.phone}</a>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase text-[var(--text-muted)]">City</p>
                    <p className="text-sm text-[var(--text-dark)]">{lead.city}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase text-[var(--text-muted)]">Preferred Contact</p>
                    <p className="text-sm text-[var(--text-dark)]">{lead.preferredContactMethod}</p>
                  </div>
                  {lead.budgetRange && (
                    <div>
                      <p className="text-xs font-semibold uppercase text-[var(--text-muted)]">Budget Range</p>
                      <p className="text-sm text-[var(--text-dark)]">{lead.budgetRange}</p>
                    </div>
                  )}
                </div>

                <div className="mt-4">
                  <p className="text-xs font-semibold uppercase text-[var(--text-muted)]">Project Details</p>
                  <p className="mt-1 text-sm text-[var(--text-dark)]">{lead.projectDetails}</p>
                </div>

                {lead.message && (
                  <div className="mt-4">
                    <p className="text-xs font-semibold uppercase text-[var(--text-muted)]">Additional Message</p>
                    <p className="mt-1 text-sm text-[var(--text-dark)]">{lead.message}</p>
                  </div>
                )}

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase text-[var(--text-muted)]">
                      Status
                    </label>
                    <select
                      value={lead.status}
                      onChange={(e) => updateStatus(lead._id, e.target.value)}
                      className="w-full rounded-lg border border-[var(--light-gray)] px-3 py-2 text-sm"
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase text-[var(--text-muted)]">
                      Internal Notes
                    </label>
                    <textarea
                      rows={2}
                      defaultValue={lead.internalNotes}
                      onChange={(e) =>
                        setNotesDraft((prev) => ({ ...prev, [lead._id]: e.target.value }))
                      }
                      onBlur={() => saveNotes(lead._id)}
                      className="w-full rounded-lg border border-[var(--light-gray)] px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                <div className="mt-5 flex justify-end">
                  <button
                    onClick={() => remove(lead._id)}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
                  >
                    <Trash2 size={15} /> Delete Lead
                  </button>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
