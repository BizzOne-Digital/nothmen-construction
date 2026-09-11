import { Schema, model, models, type Document, type Model, Types } from "mongoose";

export interface IAdminSession extends Document {
  userId: Types.ObjectId;
  sessionTokenHash: string;
  expiresAt: Date;
  createdAt: Date;
}

const AdminSessionSchema = new Schema<IAdminSession>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "AdminUser", required: true },
    sessionTokenHash: { type: String, required: true, unique: true },
    expiresAt: { type: Date, required: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

AdminSessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export const AdminSession: Model<IAdminSession> =
  models.AdminSession || model<IAdminSession>("AdminSession", AdminSessionSchema);
