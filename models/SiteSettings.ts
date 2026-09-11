import { Schema, model, models, type Document, type Model } from "mongoose";

export interface ISiteSettings extends Document {
  businessName: string;
  tagline: string;
  logoUrl: string;
  email: string;
  phone: string;
  address: string;
  serviceAreas: string[];
  socialLinks: {
    facebook?: string;
    instagram?: string;
    linkedin?: string;
  };
  seniorDiscountEnabled: boolean;
  seniorDiscountText: string;
  ctaPrimaryLabel: string;
  ctaSecondaryLabel: string;
  seoDefaultTitle: string;
  seoDefaultDescription: string;
  updatedAt: Date;
}

const SiteSettingsSchema = new Schema<ISiteSettings>(
  {
    businessName: { type: String, default: "Northmen Construction" },
    tagline: { type: String, default: "Renovate. Build. Enjoy." },
    logoUrl: { type: String, default: "" },
    email: { type: String, default: "northmen.reno@gmail.com" },
    phone: { type: String, default: "+1 647-770-6767" },
    address: { type: String, default: "Stoney Creek, Ontario" },
    serviceAreas: {
      type: [String],
      default: ["Stoney Creek", "Hamilton", "Oakville", "Greater Toronto Area"],
    },
    socialLinks: {
      facebook: { type: String, default: "" },
      instagram: { type: String, default: "" },
      linkedin: { type: String, default: "" },
    },
    seniorDiscountEnabled: { type: Boolean, default: true },
    seniorDiscountText: {
      type: String,
      default:
        "5% Senior Discount on labor for seniors (65+) looking to upgrade or renovate their homes. Contact us for details.",
    },
    ctaPrimaryLabel: { type: String, default: "Get a Free Quote" },
    ctaSecondaryLabel: { type: String, default: "Explore Services" },
    seoDefaultTitle: {
      type: String,
      default: "Northmen Construction | Home Renovations in Hamilton & Oakville",
    },
    seoDefaultDescription: {
      type: String,
      default:
        "Northmen Construction delivers premium home remodeling, decks, pergolas, siding and fencing across Stoney Creek, Hamilton, Oakville and the GTA.",
    },
  },
  { timestamps: { createdAt: false, updatedAt: true } }
);

export const SiteSettings: Model<ISiteSettings> =
  models.SiteSettings || model<ISiteSettings>("SiteSettings", SiteSettingsSchema);
