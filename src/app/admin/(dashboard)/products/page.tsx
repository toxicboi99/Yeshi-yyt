import { ProductEditor } from "@/components/admin/product-editor";
import { StatusBanner } from "@/components/admin/status-banner";
import { getProducts } from "@/lib/data";

type AdminProductsPageProps = {
  searchParams?: Promise<{
    status?: string;
  }>;
};

export default async function AdminProductsPage({
  searchParams,
}: AdminProductsPageProps) {
  const products = await getProducts();
  const status = (await searchParams)?.status;

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="eyebrow">Products</div>
        <h1 className="text-4xl font-semibold text-white">Create and update the product catalog</h1>
        <p className="max-w-3xl text-white/60">
          Each saved product updates the public product grid and detail pages right away.
        </p>
      </div>

      <StatusBanner status={status} />

      <ProductEditor />

      <div className="grid gap-5 xl:grid-cols-2">
        {products.map((product) => (
          <ProductEditor key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
