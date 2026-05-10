import { Boxes, GalleryVertical, Sparkles, Star } from "lucide-react";
import { StatusBanner } from "@/components/admin/status-banner";
import { getDashboardStats } from "@/lib/data";

type AdminOverviewPageProps = {
  searchParams?: Promise<{
    status?: string;
  }>;
};

const cards = [
  {
    key: "productCount",
    label: "Products",
    icon: Boxes,
  },
  {
    key: "galleryCount",
    label: "Gallery items",
    icon: GalleryVertical,
  },
  {
    key: "featuredProductCount",
    label: "Featured products",
    icon: Star,
  },
  {
    key: "featuredGalleryCount",
    label: "Featured gallery",
    icon: Sparkles,
  },
] as const;

export default async function AdminOverviewPage({
  searchParams,
}: AdminOverviewPageProps) {
  const status = (await searchParams)?.status;
  const stats = await getDashboardStats();

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="eyebrow">Overview</div>
        <h1 className="text-4xl font-semibold text-white">Content control center</h1>
        <p className="max-w-3xl text-white/60">
          Manage the live catalog, upload Cloudinary media, and keep the public website current
          without touching code again.
        </p>
      </div>

      <StatusBanner status={status} />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;
          const value = stats[card.key];

          return (
            <article className="panel p-6" key={card.key}>
              <div className="inline-flex rounded-2xl border border-amber-300/20 bg-amber-300/10 p-3 text-amber-200">
                <Icon className="h-5 w-5" />
              </div>
              <div className="mt-5 text-sm uppercase tracking-[0.2em] text-white/45">
                {card.label}
              </div>
              <div className="mt-2 text-4xl font-semibold text-white">{value}</div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
