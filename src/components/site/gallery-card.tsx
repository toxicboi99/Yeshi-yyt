import type { GalleryItem } from "@prisma/client";
import { MediaFrame } from "@/components/site/media-frame";

type GalleryCardProps = {
  item: GalleryItem;
};

export function GalleryCard({ item }: GalleryCardProps) {
  return (
    <article className="panel overflow-hidden">
      <div className="relative aspect-[4/3]">
        <MediaFrame
          className="h-full w-full rounded-none"
          mediaAlt={item.mediaAlt}
          mediaPublicId={item.mediaPublicId}
          mediaResourceType={item.mediaResourceType}
          mediaSecureUrl={item.mediaSecureUrl}
          videoDuration={item.videoDuration}
        />
      </div>

      <div className="space-y-3 p-5">
        <div className="flex flex-wrap items-center gap-2">
          {item.featured ? (
            <span className="rounded-full border border-amber-500/18 bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-amber-900">
              Featured
            </span>
          ) : null}
          <span className="rounded-full border border-emerald-950/10 bg-emerald-50 px-3 py-1 text-xs uppercase tracking-[0.2em] text-emerald-900/65">
            {item.mediaResourceType === "VIDEO" ? "Video" : "Image"}
          </span>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-emerald-950">{item.title}</h3>
          {item.description ? (
            <p className="mt-2 text-sm leading-7 text-emerald-950/64">{item.description}</p>
          ) : null}
        </div>
      </div>
    </article>
  );
}
