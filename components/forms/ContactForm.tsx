"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { useState } from "react";
import {
  contactFormSchema,
  type ContactFormInput,
  PROJECT_TYPES,
  CONTACT_METHODS,
  BUDGET_RANGES,
} from "@/lib/validations";

export default function ContactForm() {
  const [submitting, setSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormInput>({
    resolver: zodResolver(contactFormSchema) as never,
    defaultValues: {
      preferredContactMethod: "Email",
      projectType: PROJECT_TYPES[0],
    },
  });

  const onSubmit = async (data: ContactFormInput) => {
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();

      if (!res.ok) {
        toast.error(json.error || "Something went wrong. Please try again.");
        return;
      }

      toast.success("Thanks! We'll be in touch shortly.");
      reset();
    } catch {
      toast.error("Network error. Please try again in a moment.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-[var(--light-gray)] bg-white px-4 py-3 text-sm text-[var(--text-dark)] outline-none transition-colors focus:border-[var(--primary-blue)]";
  const labelClass = "mb-1.5 block text-sm font-semibold text-[var(--text-dark)]";
  const errorClass = "mt-1 text-xs font-medium text-red-600";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClass}>Full Name</label>
          <input className={inputClass} {...register("fullName")} placeholder="Jane Doe" />
          {errors.fullName && <p className={errorClass}>{errors.fullName.message}</p>}
        </div>
        <div>
          <label className={labelClass}>Email</label>
          <input className={inputClass} type="email" {...register("email")} placeholder="jane@email.com" />
          {errors.email && <p className={errorClass}>{errors.email.message}</p>}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClass}>Phone</label>
          <input className={inputClass} type="tel" {...register("phone")} placeholder="(555) 555-5555" />
          {errors.phone && <p className={errorClass}>{errors.phone.message}</p>}
        </div>
        <div>
          <label className={labelClass}>City</label>
          <input className={inputClass} {...register("city")} placeholder="Hamilton" />
          {errors.city && <p className={errorClass}>{errors.city.message}</p>}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClass}>Project Type</label>
          <select className={inputClass} {...register("projectType")}>
            {PROJECT_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass}>Preferred Contact Method</label>
          <select className={inputClass} {...register("preferredContactMethod")}>
            {CONTACT_METHODS.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className={labelClass}>Budget Range (optional)</label>
        <select className={inputClass} {...register("budgetRange")} defaultValue="">
          <option value="">Prefer not to say</option>
          {BUDGET_RANGES.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelClass}>Project Details</label>
        <textarea
          className={inputClass}
          rows={4}
          {...register("projectDetails")}
          placeholder="Tell us about the space, size, and what you have in mind..."
        />
        {errors.projectDetails && <p className={errorClass}>{errors.projectDetails.message}</p>}
      </div>

      <div>
        <label className={labelClass}>Additional Message (optional)</label>
        <textarea className={inputClass} rows={3} {...register("message")} placeholder="Anything else we should know?" />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-full bg-[var(--primary-blue)] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--blue-dark)] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {submitting ? "Sending..." : "Send My Free Quote Request"}
      </button>
    </form>
  );
}
