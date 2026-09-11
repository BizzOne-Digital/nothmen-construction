import { Schema, model, models, type Document, type Model } from "mongoose";

export interface IPageContent extends Document {
  page: string;
  section: string;
  data: Record<string, unknown>;
  updatedAt: Date;
}

const PageContentSchema = new Schema<IPageContent>(
  {
    page: { type: String, required: true },
    section: { type: String, required: true },
    data: { type: Schema.Types.Mixed, default: {} },
  },
  { timestamps: { createdAt: false, updatedAt: true } }
);

PageContentSchema.index({ page: 1, section: 1 }, { unique: true });

export const PageContent: Model<IPageContent> =
  models.PageContent || model<IPageContent>("PageContent", PageContentSchema);
