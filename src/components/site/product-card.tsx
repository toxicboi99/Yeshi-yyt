import Link from "next/link";
import type { Product } from "@prisma/client";
import { ArrowRight } from "lucide-react";
import { MediaFrame } from "@/components/site/media-frame";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="panel overflow-hidden">
      <div className="relative aspect-[4/3]">
        <MediaFrame
          className="h-full w-full rounded-none"
          mediaAlt={product.mediaAlt}
          mediaPublicId={product.mediaPublicId}
          mediaResourceType={product.mediaResourceType}
          mediaSecureUrl={product.mediaSecureUrl}
          videoDuration={product.videoDuration}
        />
      </div>

      <div className="space-y-4 p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-amber-500/18 bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-amber-900">
            {product.category}
          </span>
          {product.featured ? (
            <span className="rounded-full border border-emerald-800/12 bg-emerald-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-900">
              Featured
            </span>
          ) : null}
        </div>

        <div className="space-y-2">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-xl font-semibold text-emerald-950">{product.name}</h3>
            {product.priceLabel ? (
              <span className="text-sm font-medium text-emerald-800">
                {product.priceLabel}
              </span>
            ) : null}
          </div>
          <p className="text-sm leading-7 text-emerald-950/64">{product.summary}</p>
        </div>

        <Link
          className="inline-flex items-center gap-2 text-sm font-medium text-emerald-800 transition hover:text-emerald-950"
          href={`/products/${product.slug}`}
        >
          View details
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
