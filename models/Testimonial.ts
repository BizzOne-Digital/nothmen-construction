import { Schema, model, models, type Document, type Model } from "mongoose";

export interface ITestimonial extends Document {
  name: string;
  location: string;
  quote: string;
  rating: number;
  photoUrl: string;
  published: boolean;
  sortOrder: number;
  isDemoData: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const TestimonialSchema = new Schema<ITestimonial>(
  {
    name: { type: String, required: true },
    location: { type: String, default: "" },
    quote: { type: String, required: true },
    rating: { type: Number, default: 5, min: 1, max: 5 },
    photoUrl: { type: String, default: "" },
    published: { type: Boolean, default: true },
    sortOrder: { type: Number, default: 0 },
    isDemoData: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Testimonial: Model<ITestimonial> =
  models.Testimonial || model<ITestimonial>("Testimonial", TestimonialSchema);
