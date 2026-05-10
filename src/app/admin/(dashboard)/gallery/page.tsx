import { GalleryEditor } from "@/components/admin/gallery-editor";
import { StatusBanner } from "@/components/admin/status-banner";
import { getGalleryItems } from "@/lib/data";

type AdminGalleryPageProps = {
  searchParams?: Promise<{
    status?: string;
  }>;
};

export default async function AdminGalleryPage({
  searchParams,
}: AdminGalleryPageProps) {
  const items = await getGalleryItems();
  const status = (await searchParams)?.status;

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="eyebrow">Gallery</div>
        <h1 className="text-4xl font-semibold text-white">Manage visual storytelling</h1>
        <p className="max-w-3xl text-white/60">
          Upload either images or videos, feature the strongest entries, and keep the gallery page fresh.
        </p>
      </div>

      <StatusBanner status={status} />

      <GalleryEditor />

      <div className="grid gap-5 xl:grid-cols-2">
        {items.map((item) => (
          <GalleryEditor item={item} key={item.id} />
        ))}
      </div>
    </div>
  );
}
