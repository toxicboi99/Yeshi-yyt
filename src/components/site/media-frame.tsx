import Image from "next/image";
import { PlayCircle } from "lucide-react";
import { buildCloudinaryUrl, buildVideoPosterUrl } from "@/lib/cloudinary";
import { cn, formatDuration } from "@/lib/utils";

type MediaFrameProps = {
  mediaPublicId: string;
  mediaSecureUrl: string;
  mediaResourceType: "IMAGE" | "VIDEO";
  mediaAlt?: string | null;
  videoDuration?: number | null;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

export function MediaFrame({
  mediaPublicId,
  mediaSecureUrl,
  mediaResourceType,
  mediaAlt,
  videoDuration,
  className,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
}: MediaFrameProps) {
  if (mediaResourceType === "VIDEO") {
    return (
      <div className={cn("relative overflow-hidden rounded-[1.75rem]", className)}>
        <video
          className="h-full w-full object-cover"
          controls
          poster={buildVideoPosterUrl({
            publicId: mediaPublicId,
            secureUrl: mediaSecureUrl,
            width: 1400,
          })}
          preload="metadata"
        >
          <source
            src={buildCloudinaryUrl({
              publicId: mediaPublicId,
              secureUrl: mediaSecureUrl,
              resourceType: "VIDEO",
              width: 1600,
            })}
          />
        </video>
        <div className="pointer-events-none absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/85 px-3 py-1.5 text-xs font-medium text-emerald-950/80 backdrop-blur">
          <PlayCircle className="h-3.5 w-3.5 text-amber-300" />
          {formatDuration(videoDuration) || "Video"}
        </div>
      </div>
    );
  }

  return (
    <div className={cn("relative overflow-hidden rounded-[1.75rem]", className)}>
      <Image
        alt={mediaAlt || "YYT media"}
        className="h-full w-full object-cover"
        fill
        priority={priority}
        sizes={sizes}
        src={buildCloudinaryUrl({
          publicId: mediaPublicId,
          secureUrl: mediaSecureUrl,
          resourceType: "IMAGE",
          width: 1600,
          height: 1200,
          crop: "fill",
        })}
      />
    </div>
  );
}
