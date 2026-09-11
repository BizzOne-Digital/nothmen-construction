import { requireAdminOrRedirect } from "@/lib/session";
import { connectToDatabase } from "@/lib/mongodb";
import { PageContent } from "@/models/PageContent";
import AdminShell from "@/components/admin/AdminShell";
import HeroContentForm from "@/components/admin/HeroContentForm";

export const dynamic = "force-dynamic";

const DEFAULT_HERO = {
  eyebrow: "RENOVATE • BUILD • ENJOY",
  heading: "Premium Living & Home Transformations",
  headingHighlight: "Built to Last.",
  subheading:
    "Northmen Construction plans and builds full home renovations, decks, pergolas, siding and fencing for homeowners across Stoney Creek, Hamilton, Oakville and the GTA — with craftsmanship you can count on for years to come.",
  image: "/hero.png",
};

export default async function AdminPagesPage() {
  const admin = await requireAdminOrRedirect();
  const conn = await connectToDatabase();

  const hero = conn ? await PageContent.findOne({ page: "home", section: "hero" }) : null;
  const initial =
    hero?.data && Object.keys(hero.data).length > 0
      ? { ...DEFAULT_HERO, ...hero.data }
      : DEFAULT_HERO;

  return (
    <AdminShell
      adminName={admin.name}
      title="Pages"
      description="Edit key editable sections of your homepage. Other page copy (About, Services, FAQ) is managed through their dedicated admin sections."
    >
      {!conn && (
        <div className="mb-6 max-w-2xl rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-800">
          No database connection is currently configured. Changes here
          won&apos;t be saved until MONGODB_URI is set.
        </div>
      )}
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-[var(--text-muted)]">
        Homepage Hero
      </h2>
      <HeroContentForm initial={initial as typeof DEFAULT_HERO} />
    </AdminShell>
  );
}
