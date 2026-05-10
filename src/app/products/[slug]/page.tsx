import { notFound } from "next/navigation";
import { MediaFrame } from "@/components/site/media-frame";
import { getProductBySlug } from "@/lib/data";

type ProductDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export const dynamic = "force-dynamic";

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <section className="shell py-16 sm:py-20">
      <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-emerald-900/8 bg-white">
          <MediaFrame
            className="h-full w-full"
            mediaAlt={product.mediaAlt}
            mediaPublicId={product.mediaPublicId}
            mediaResourceType={product.mediaResourceType}
            mediaSecureUrl={product.mediaSecureUrl}
            priority
            videoDuration={product.videoDuration}
          />
        </div>

        <div className="panel p-6 sm:p-8">
          <div className="space-y-4">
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

            <h1 className="text-balance text-4xl font-semibold text-emerald-950 sm:text-5xl">
              {product.name}
            </h1>

            <p className="text-lg leading-8 text-emerald-950/68">{product.summary}</p>

            {product.priceLabel ? (
              <div className="rounded-3xl border border-emerald-900/8 bg-[#f8fbf4] px-5 py-4">
                <div className="font-mono text-xs uppercase tracking-[0.28em] text-emerald-800/70">
                  Commercial note
                </div>
                <div className="mt-2 text-xl font-semibold text-emerald-950">
                  {product.priceLabel}
                </div>
              </div>
            ) : null}
          </div>

          <div className="mt-8 space-y-4 text-base leading-8 text-emerald-950/72">
            {product.description.split("\n").map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
