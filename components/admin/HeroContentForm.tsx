"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import LocalImageField from "@/components/admin/LocalImageField";

interface HeroData {
  eyebrow: string;
  heading: string;
  headingHighlight: string;
  subheading: string;
  image: string;
}

export default function HeroContentForm({ initial }: { initial: HeroData }) {
  const [values, setValues] = useState<HeroData>(initial);
  const [saving, setSaving] = useState(false);

  const save = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/pages", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ page: "home", section: "hero", data: values }),
      });
      const json = await res.json();
      if (!res.ok) {
        toast.error(json.error || "Failed to save.");
        return;
      }
      toast.success("Homepage hero updated.");
    } catch {
      toast.error("Network error. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-[var(--light-gray)] px-4 py-2.5 text-sm outline-none focus:border-[var(--primary-blue)]";
  const labelClass = "mb-1.5 block text-sm font-semibold text-[var(--text-dark)]";

  return (
    <div className="max-w-2xl space-y-4 rounded-2xl border border-[var(--light-gray)] bg-white p-6">
      <div>
        <label className={labelClass}>Eyebrow</label>
        <input
          className={inputClass}
          value={values.eyebrow}
          onChange={(e) => setValues((p) => ({ ...p, eyebrow: e.target.value }))}
        />
      </div>
      <div>
        <label className={labelClass}>Heading</label>
        <input
          className={inputClass}
          value={values.heading}
          onChange={(e) => setValues((p) => ({ ...p, heading: e.target.value }))}
        />
      </div>
      <div>
        <label className={labelClass}>Heading Highlight (shown in blue)</label>
        <input
          className={inputClass}
          value={values.headingHighlight}
          onChange={(e) => setValues((p) => ({ ...p, headingHighlight: e.target.value }))}
        />
      </div>
      <LocalImageField
        label="Hero Background Image"
        value={values.image}
        onChange={(url) => setValues((p) => ({ ...p, image: url }))}
        folder="pages"
      />
      <div>
        <label className={labelClass}>Subheading</label>
        <textarea
          rows={3}
          className={inputClass}
          value={values.subheading}
          onChange={(e) => setValues((p) => ({ ...p, subheading: e.target.value }))}
        />
      </div>
      <button
        onClick={save}
        disabled={saving}
        className="rounded-full bg-[var(--primary-blue)] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[var(--blue-dark)] disabled:opacity-60"
      >
        {saving ? "Saving..." : "Save Hero Content"}
      </button>
    </div>
  );
}
