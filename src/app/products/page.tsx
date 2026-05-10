import { EmptyState } from "@/components/site/empty-state";
import { ProductCard } from "@/components/site/product-card";
import { SectionHeading } from "@/components/site/section-heading";
import { getProducts } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <section className="shell py-16 sm:py-20">
      <SectionHeading
        eyebrow="Products"
        title="Premium Bhutanese products for export"
        description="Explore our current catalog of agricultural goods prepared for dependable sourcing and cross-border supply."
      />

      <div className="mt-10">
        {products.length ? (
          <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <EmptyState
            actionHref="/contact"
            actionLabel="Request product information"
            description="Our catalog is being updated. Contact us directly for current availability and sourcing details."
            title="Fresh catalog updates are on the way"
          />
        )}
      </div>
    </section>
  );
}
