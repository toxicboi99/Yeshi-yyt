import { EmptyState } from "@/components/site/empty-state";
import { GalleryCard } from "@/components/site/gallery-card";
import { SectionHeading } from "@/components/site/section-heading";
import { getGalleryItems } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function GalleryPage() {
  const galleryItems = await getGalleryItems();

  return (
    <section className="shell py-16 sm:py-20">
      <SectionHeading
        eyebrow="Gallery"
        title="Moments from our products and operations"
        description="A visual look at YYT's produce, handling standards, and export journey."
      />

      <div className="mt-10">
        {galleryItems.length ? (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {galleryItems.map((item) => (
              <GalleryCard item={item} key={item.id} />
            ))}
          </div>
        ) : (
          <EmptyState
            actionHref="/contact"
            actionLabel="Request company profile"
            description="Gallery highlights will be published here as our latest products and logistics moments are added."
            title="Gallery updates are coming soon"
          />
        )}
      </div>
    </section>
  );
}
