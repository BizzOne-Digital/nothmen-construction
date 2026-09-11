import { Schema, model, models, type Document, type Model } from "mongoose";

export interface IProject extends Document {
  title: string;
  slug: string;
  category: string;
  location: string;
  description: string;
  coverImageUrl: string;
  galleryImageUrls: string[];
  date: Date;
  featured: boolean;
  published: boolean;
  sortOrder: number;
  isRepresentativeImage: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ProjectSchema = new Schema<IProject>(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    category: { type: String, required: true },
    location: { type: String, default: "" },
    description: { type: String, default: "" },
    coverImageUrl: { type: String, default: "" },
    galleryImageUrls: { type: [String], default: [] },
    date: { type: Date, default: Date.now },
    featured: { type: Boolean, default: false },
    published: { type: Boolean, default: true },
    sortOrder: { type: Number, default: 0 },
    isRepresentativeImage: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Project: Model<IProject> =
  models.Project || model<IProject>("Project", ProjectSchema);
