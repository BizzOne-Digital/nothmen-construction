import { requireAdminOrRedirect } from "@/lib/session";
import { connectToDatabase } from "@/lib/mongodb";
import { SiteSettings } from "@/models/SiteSettings";
import AdminShell from "@/components/admin/AdminShell";
import SettingsForm from "@/components/admin/SettingsForm";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const admin = await requireAdminOrRedirect();
  const conn = await connectToDatabase();

  let settings = null;
  if (conn) {
    settings = await SiteSettings.findOne({});
    if (!settings) {
      settings = await SiteSettings.create({});
    }
  }

  const initial = settings
    ? JSON.parse(JSON.stringify(settings))
    : {
        businessName: "Northmen Construction",
        tagline: "Renovate. Build. Enjoy.",
        logoUrl: "",
        email: "northmen.reno@gmail.com",
        phone: "+1 647-770-6767",
        address: "Stoney Creek, Ontario",
        serviceAreas: ["Stoney Creek", "Hamilton", "Oakville", "Greater Toronto Area"],
        socialLinks: {},
        seniorDiscountEnabled: true,
        seniorDiscountText:
          "5% Senior Discount on labor for seniors (65+) looking to upgrade or renovate their homes. Contact us for details.",
        ctaPrimaryLabel: "Get a Free Quote",
        ctaSecondaryLabel: "Explore Services",
        seoDefaultTitle: "Northmen Construction | Home Renovations in Hamilton & Oakville",
        seoDefaultDescription:
          "Northmen Construction delivers premium home remodeling, decks, pergolas, siding and fencing across Stoney Creek, Hamilton, Oakville and the GTA.",
      };

  return (
    <AdminShell adminName={admin.name} title="Settings" description="Manage business information, CTAs and SEO defaults.">
      {!conn && (
        <div className="mb-6 max-w-3xl rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-800">
          No database connection is currently configured. Changes here
          won&apos;t be saved until MONGODB_URI is set.
        </div>
      )}
      <SettingsForm initial={initial} />
    </AdminShell>
  );
}
