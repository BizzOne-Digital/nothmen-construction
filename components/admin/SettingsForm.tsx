"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import LocalImageField from "@/components/admin/LocalImageField";

interface Settings {
  businessName: string;
  tagline: string;
  logoUrl: string;
  email: string;
  phone: string;
  address: string;
  serviceAreas: string[];
  socialLinks: { facebook?: string; instagram?: string; linkedin?: string };
  seniorDiscountEnabled: boolean;
  seniorDiscountText: string;
  ctaPrimaryLabel: string;
  ctaSecondaryLabel: string;
  seoDefaultTitle: string;
  seoDefaultDescription: string;
}

export default function SettingsForm({ initial }: { initial: Settings }) {
  const [values, setValues] = useState<Settings>(initial);
  const [saving, setSaving] = useState(false);

  const set = <K extends keyof Settings>(key: K, value: Settings[K]) =>
    setValues((prev) => ({ ...prev, [key]: value }));

  const save = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = await res.json();
      if (!res.ok) {
        toast.error(json.error || "Failed to save settings.");
        return;
      }
      setValues(json.item);
      toast.success("Settings saved.");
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
    <div className="max-w-3xl space-y-8">
      <section className="rounded-2xl border border-[var(--light-gray)] bg-white p-6">
        <h2 className="text-lg font-bold text-[var(--text-dark)]">Business Info</h2>
        <div className="mt-4 space-y-4">
          <div>
            <label className={labelClass}>Business Name</label>
            <input className={inputClass} value={values.businessName} onChange={(e) => set("businessName", e.target.value)} />
          </div>
          <div>
            <label className={labelClass}>Tagline</label>
            <input className={inputClass} value={values.tagline} onChange={(e) => set("tagline", e.target.value)} />
          </div>
          <LocalImageField label="Logo" value={values.logoUrl} onChange={(url) => set("logoUrl", url)} folder="pages" />
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Email</label>
              <input className={inputClass} value={values.email} onChange={(e) => set("email", e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Phone</label>
              <input className={inputClass} value={values.phone} onChange={(e) => set("phone", e.target.value)} />
            </div>
          </div>
          <div>
            <label className={labelClass}>Address</label>
            <input className={inputClass} value={values.address} onChange={(e) => set("address", e.target.value)} />
          </div>
          <div>
            <label className={labelClass}>Service Areas (comma separated)</label>
            <input
              className={inputClass}
              value={values.serviceAreas.join(", ")}
              onChange={(e) => set("serviceAreas", e.target.value.split(",").map((s) => s.trim()).filter(Boolean))}
            />
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-[var(--light-gray)] bg-white p-6">
        <h2 className="text-lg font-bold text-[var(--text-dark)]">Social Links</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div>
            <label className={labelClass}>Facebook</label>
            <input
              className={inputClass}
              value={values.socialLinks.facebook ?? ""}
              onChange={(e) => set("socialLinks", { ...values.socialLinks, facebook: e.target.value })}
            />
          </div>
          <div>
            <label className={labelClass}>Instagram</label>
            <input
              className={inputClass}
              value={values.socialLinks.instagram ?? ""}
              onChange={(e) => set("socialLinks", { ...values.socialLinks, instagram: e.target.value })}
            />
          </div>
          <div>
            <label className={labelClass}>LinkedIn</label>
            <input
              className={inputClass}
              value={values.socialLinks.linkedin ?? ""}
              onChange={(e) => set("socialLinks", { ...values.socialLinks, linkedin: e.target.value })}
            />
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-[var(--light-gray)] bg-white p-6">
        <h2 className="text-lg font-bold text-[var(--text-dark)]">Senior Discount</h2>
        <div className="mt-4 space-y-4">
          <label className="flex items-center gap-2 text-sm font-medium text-[var(--text-dark)]">
            <input
              type="checkbox"
              checked={values.seniorDiscountEnabled}
              onChange={(e) => set("seniorDiscountEnabled", e.target.checked)}
            />
            Show senior discount banner
          </label>
          <div>
            <label className={labelClass}>Senior Discount Text</label>
            <textarea
              rows={2}
              className={inputClass}
              value={values.seniorDiscountText}
              onChange={(e) => set("seniorDiscountText", e.target.value)}
            />
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-[var(--light-gray)] bg-white p-6">
        <h2 className="text-lg font-bold text-[var(--text-dark)]">CTA Labels</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Primary CTA Label</label>
            <input className={inputClass} value={values.ctaPrimaryLabel} onChange={(e) => set("ctaPrimaryLabel", e.target.value)} />
          </div>
          <div>
            <label className={labelClass}>Secondary CTA Label</label>
            <input className={inputClass} value={values.ctaSecondaryLabel} onChange={(e) => set("ctaSecondaryLabel", e.target.value)} />
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-[var(--light-gray)] bg-white p-6">
        <h2 className="text-lg font-bold text-[var(--text-dark)]">SEO Defaults</h2>
        <div className="mt-4 space-y-4">
          <div>
            <label className={labelClass}>Default SEO Title</label>
            <input className={inputClass} value={values.seoDefaultTitle} onChange={(e) => set("seoDefaultTitle", e.target.value)} />
          </div>
          <div>
            <label className={labelClass}>Default SEO Description</label>
            <textarea
              rows={2}
              className={inputClass}
              value={values.seoDefaultDescription}
              onChange={(e) => set("seoDefaultDescription", e.target.value)}
            />
          </div>
        </div>
      </section>

      <button
        onClick={save}
        disabled={saving}
        className="rounded-full bg-[var(--primary-blue)] px-7 py-3 text-sm font-semibold text-white hover:bg-[var(--blue-dark)] disabled:opacity-60"
      >
        {saving ? "Saving..." : "Save Settings"}
      </button>
    </div>
  );
}
