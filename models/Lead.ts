import { Schema, model, models, type Document, type Model } from "mongoose";

export type LeadStatus =
  | "New"
  | "Contacted"
  | "Quoted"
  | "In Progress"
  | "Closed"
  | "Archived";

export interface ILead extends Document {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  projectType: string;
  projectDetails: string;
  preferredContactMethod: "Email" | "Phone" | "Text";
  message: string;
  budgetRange?: string;
  status: LeadStatus;
  internalNotes: string;
  createdAt: Date;
  updatedAt: Date;
}

const LeadSchema = new Schema<ILead>(
  {
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    city: { type: String, required: true },
    projectType: { type: String, required: true },
    projectDetails: { type: String, required: true },
    preferredContactMethod: {
      type: String,
      enum: ["Email", "Phone", "Text"],
      default: "Email",
    },
    message: { type: String, default: "" },
    budgetRange: { type: String, default: "" },
    status: {
      type: String,
      enum: ["New", "Contacted", "Quoted", "In Progress", "Closed", "Archived"],
      default: "New",
    },
    internalNotes: { type: String, default: "" },
  },
  { timestamps: true }
);

export const Lead: Model<ILead> = models.Lead || model<ILead>("Lead", LeadSchema);
