"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { Plus, Pencil, Trash2, ArrowUp, ArrowDown, X } from "lucide-react";
import LocalImageField from "@/components/admin/LocalImageField";

export type FieldType =
  | "text"
  | "textarea"
  | "number"
  | "boolean"
  | "image"
  | "stringlist"
  | "select";

export interface FieldConfig {
  name: string;
  label: string;
  type: FieldType;
  options?: string[];
  required?: boolean;
  imageFolder?: "products" | "gallery" | "pages" | "misc";
  columnLabel?: string;
  showInTable?: boolean;
}

interface Item {
  _id: string;
  sortOrder?: number;
  [key: string]: unknown;
}

export default function CrudManager({
  apiBase,
  fields,
  initialItems,
  publishField,
  titleField = "title",
  emptyLabel = "item",
}: {
  apiBase: string;
  fields: FieldConfig[];
  initialItems: Item[];
  publishField?: string;
  titleField?: string;
  emptyLabel?: string;
}) {
  const [items, setItems] = useState<Item[]>(initialItems);
  const [editing, setEditing] = useState<Item | null>(null);
  const [creating, setCreating] = useState(false);
  const [formValues, setFormValues] = useState<Record<string, unknown>>({});
  const [saving, setSaving] = useState(false);

  const sorted = [...items].sort(
    (a, b) => (Number(a.sortOrder) || 0) - (Number(b.sortOrder) || 0)
  );

  const openCreate = () => {
    const defaults: Record<string, unknown> = {};
    fields.forEach((f) => {
      if (f.type === "boolean") defaults[f.name] = f.name === publishField ? true : false;
      else if (f.type === "stringlist") defaults[f.name] = [];
      else if (f.type === "number") defaults[f.name] = 0;
      else defaults[f.name] = f.type === "select" ? f.options?.[0] ?? "" : "";
    });
    setFormValues(defaults);
    setCreating(true);
    setEditing(null);
  };

  const openEdit = (item: Item) => {
    setFormValues({ ...item });
    setEditing(item);
    setCreating(false);
  };

  const closeForm = () => {
    setEditing(null);
    setCreating(false);
    setFormValues({});
  };

  const save = async () => {
    setSaving(true);
    try {
      const isEdit = Boolean(editing);
      const url = isEdit ? `${apiBase}/${editing!._id}` : apiBase;
      const method = isEdit ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formValues),
      });
      const json = await res.json();

      if (!res.ok) {
        toast.error(json.error || "Failed to save.");
        return;
      }

      if (isEdit) {
        setItems((prev) => prev.map((it) => (it._id === editing!._id ? json.item : it)));
        toast.success("Updated successfully.");
      } else {
        setItems((prev) => [...prev, json.item]);
        toast.success("Created successfully.");
      }
      closeForm();
    } catch {
      toast.error("Network error. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const remove = async (item: Item) => {
    if (!confirm(`Delete this ${emptyLabel}? This cannot be undone.`)) return;
    try {
      const res = await fetch(`${apiBase}/${item._id}`, { method: "DELETE" });
      if (!res.ok) {
        const json = await res.json().catch(() => ({}));
        toast.error(json.error || "Failed to delete.");
        return;
      }
      setItems((prev) => prev.filter((it) => it._id !== item._id));
      toast.success("Deleted.");
    } catch {
      toast.error("Network error. Please try again.");
    }
  };

  const togglePublish = async (item: Item) => {
    if (!publishField) return;
    const newValue = !item[publishField];
    try {
      const res = await fetch(`${apiBase}/${item._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...item, [publishField]: newValue }),
      });
      const json = await res.json();
      if (!res.ok) {
        toast.error(json.error || "Failed to update.");
        return;
      }
      setItems((prev) => prev.map((it) => (it._id === item._id ? json.item : it)));
    } catch {
      toast.error("Network error.");
    }
  };

  const move = async (item: Item, direction: -1 | 1) => {
    const idx = sorted.findIndex((it) => it._id === item._id);
    const swapWith = sorted[idx + direction];
    if (!swapWith) return;

    const itemOrder = Number(item.sortOrder) || 0;
    const swapOrder = Number(swapWith.sortOrder) || 0;

    try {
      const [res1, res2] = await Promise.all([
        fetch(`${apiBase}/${item._id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...item, sortOrder: swapOrder }),
        }),
        fetch(`${apiBase}/${swapWith._id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...swapWith, sortOrder: itemOrder }),
        }),
      ]);
      const [json1, json2] = await Promise.all([res1.json(), res2.json()]);
      if (res1.ok && res2.ok) {
        setItems((prev) =>
          prev.map((it) => {
            if (it._id === json1.item._id) return json1.item;
            if (it._id === json2.item._id) return json2.item;
            return it;
          })
        );
      }
    } catch {
      toast.error("Failed to reorder.");
    }
  };

  const tableFields = fields.filter((f) => f.showInTable !== false && f.type !== "image");

  return (
    <div>
      <div className="flex justify-end">
        <button
          onClick={openCreate}
          className="flex items-center gap-2 rounded-full bg-[var(--primary-blue)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--blue-dark)]"
        >
          <Plus size={16} /> Add New
        </button>
      </div>

      <div className="mt-6 overflow-x-auto rounded-xl border border-[var(--light-gray)] bg-white">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-[var(--light-gray)] bg-[var(--off-white)] text-xs uppercase tracking-wide text-[var(--text-muted)]">
            <tr>
              <th className="px-4 py-3">{tableFields[0]?.columnLabel || tableFields[0]?.label}</th>
              {publishField && <th className="px-4 py-3">Published</th>}
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {sorted.length === 0 && (
              <tr>
                <td colSpan={3} className="px-4 py-8 text-center text-[var(--text-muted)]">
                  No {emptyLabel}s yet. Click &quot;Add New&quot; to create one.
                </td>
              </tr>
            )}
            {sorted.map((item) => (
              <tr key={item._id} className="border-b border-[var(--light-gray)] last:border-0">
                <td className="px-4 py-3 font-medium text-[var(--text-dark)]">
                  {String(item[titleField] ?? item.name ?? item.question ?? "Untitled")}
                </td>
                {publishField && (
                  <td className="px-4 py-3">
                    <button
                      onClick={() => togglePublish(item)}
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        item[publishField]
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      {item[publishField] ? "Published" : "Draft"}
                    </button>
                  </td>
                )}
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1.5">
                    <button
                      onClick={() => move(item, -1)}
                      className="rounded p-1.5 text-[var(--text-muted)] hover:bg-[var(--off-white)]"
                      aria-label="Move up"
                    >
                      <ArrowUp size={15} />
                    </button>
                    <button
                      onClick={() => move(item, 1)}
                      className="rounded p-1.5 text-[var(--text-muted)] hover:bg-[var(--off-white)]"
                      aria-label="Move down"
                    >
                      <ArrowDown size={15} />
                    </button>
                    <button
                      onClick={() => openEdit(item)}
                      className="rounded p-1.5 text-[var(--primary-blue)] hover:bg-[var(--off-white)]"
                      aria-label="Edit"
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      onClick={() => remove(item)}
                      className="rounded p-1.5 text-red-600 hover:bg-red-50"
                      aria-label="Delete"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {(editing || creating) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-7">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-[var(--text-dark)]">
                {creating ? "Add New" : "Edit"} {emptyLabel}
              </h2>
              <button onClick={closeForm} className="text-[var(--text-muted)] hover:text-[var(--text-dark)]">
                <X size={20} />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              {fields.map((field) => (
                <div key={field.name}>
                  {field.type === "image" ? (
                    <LocalImageField
                      label={field.label}
                      value={String(formValues[field.name] ?? "")}
                      onChange={(url) =>
                        setFormValues((prev) => ({ ...prev, [field.name]: url }))
                      }
                      folder={field.imageFolder}
                    />
                  ) : field.type === "boolean" ? (
                    <label className="flex items-center gap-2 text-sm font-medium text-[var(--text-dark)]">
                      <input
                        type="checkbox"
                        checked={Boolean(formValues[field.name])}
                        onChange={(e) =>
                          setFormValues((prev) => ({ ...prev, [field.name]: e.target.checked }))
                        }
                      />
                      {field.label}
                    </label>
                  ) : field.type === "textarea" ? (
                    <>
                      <label className="mb-1.5 block text-sm font-semibold text-[var(--text-dark)]">
                        {field.label}
                      </label>
                      <textarea
                        rows={4}
                        value={String(formValues[field.name] ?? "")}
                        onChange={(e) =>
                          setFormValues((prev) => ({ ...prev, [field.name]: e.target.value }))
                        }
                        className="w-full rounded-lg border border-[var(--light-gray)] px-4 py-2.5 text-sm outline-none focus:border-[var(--primary-blue)]"
                      />
                    </>
                  ) : field.type === "number" ? (
                    <>
                      <label className="mb-1.5 block text-sm font-semibold text-[var(--text-dark)]">
                        {field.label}
                      </label>
                      <input
                        type="number"
                        value={Number(formValues[field.name] ?? 0)}
                        onChange={(e) =>
                          setFormValues((prev) => ({
                            ...prev,
                            [field.name]: Number(e.target.value),
                          }))
                        }
                        className="w-full rounded-lg border border-[var(--light-gray)] px-4 py-2.5 text-sm outline-none focus:border-[var(--primary-blue)]"
                      />
                    </>
                  ) : field.type === "select" ? (
                    <>
                      <label className="mb-1.5 block text-sm font-semibold text-[var(--text-dark)]">
                        {field.label}
                      </label>
                      <select
                        value={String(formValues[field.name] ?? "")}
                        onChange={(e) =>
                          setFormValues((prev) => ({ ...prev, [field.name]: e.target.value }))
                        }
                        className="w-full rounded-lg border border-[var(--light-gray)] px-4 py-2.5 text-sm outline-none focus:border-[var(--primary-blue)]"
                      >
                        {field.options?.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </>
                  ) : field.type === "stringlist" ? (
                    <>
                      <label className="mb-1.5 block text-sm font-semibold text-[var(--text-dark)]">
                        {field.label}{" "}
                        <span className="font-normal text-[var(--text-muted)]">
                          (one per line)
                        </span>
                      </label>
                      <textarea
                        rows={4}
                        value={(formValues[field.name] as string[] | undefined)?.join("\n") ?? ""}
                        onChange={(e) =>
                          setFormValues((prev) => ({
                            ...prev,
                            [field.name]: e.target.value
                              .split("\n")
                              .map((s) => s.trim())
                              .filter(Boolean),
                          }))
                        }
                        className="w-full rounded-lg border border-[var(--light-gray)] px-4 py-2.5 text-sm outline-none focus:border-[var(--primary-blue)]"
                      />
                    </>
                  ) : (
                    <>
                      <label className="mb-1.5 block text-sm font-semibold text-[var(--text-dark)]">
                        {field.label}
                      </label>
                      <input
                        type="text"
                        value={String(formValues[field.name] ?? "")}
                        onChange={(e) =>
                          setFormValues((prev) => ({ ...prev, [field.name]: e.target.value }))
                        }
                        className="w-full rounded-lg border border-[var(--light-gray)] px-4 py-2.5 text-sm outline-none focus:border-[var(--primary-blue)]"
                      />
                    </>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={closeForm}
                className="rounded-full border border-[var(--light-gray)] px-5 py-2.5 text-sm font-semibold text-[var(--text-dark)]"
              >
                Cancel
              </button>
              <button
                onClick={save}
                disabled={saving}
                className="rounded-full bg-[var(--primary-blue)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--blue-dark)] disabled:opacity-60"
              >
                {saving ? "Saving..." : "Save"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
