import type { GalleryItem, Product } from "@prisma/client";
import { getDb, hasDatabaseUrl } from "@/lib/prisma";

async function safelyResolve<T>(fallback: T, task: () => Promise<T>) {
  if (!hasDatabaseUrl()) {
    return fallback;
  }

  try {
    return await task();
  } catch {
    return fallback;
  }
}

export async function getProducts(options?: {
  featuredOnly?: boolean;
  limit?: number;
}) {
  return safelyResolve<Product[]>([], async () =>
    getDb().product.findMany({
      where: options?.featuredOnly ? { featured: true } : undefined,
      orderBy: [{ featured: "desc" }, { sortOrder: "asc" }, { createdAt: "desc" }],
      take: options?.limit,
    }),
  );
}

export async function getProductBySlug(slug: string) {
  return safelyResolve<Product | null>(null, async () =>
    getDb().product.findUnique({
      where: { slug },
    }),
  );
}

export async function getGalleryItems(options?: {
  featuredOnly?: boolean;
  limit?: number;
}) {
  return safelyResolve<GalleryItem[]>([], async () =>
    getDb().galleryItem.findMany({
      where: options?.featuredOnly ? { featured: true } : undefined,
      orderBy: [{ featured: "desc" }, { sortOrder: "asc" }, { createdAt: "desc" }],
      take: options?.limit,
    }),
  );
}

export async function getDashboardStats() {
  return safelyResolve(
    {
      productCount: 0,
      galleryCount: 0,
      featuredProductCount: 0,
      featuredGalleryCount: 0,
    },
    async () => {
      const db = getDb();
      const [productCount, galleryCount, featuredProductCount, featuredGalleryCount] =
        await Promise.all([
          db.product.count(),
          db.galleryItem.count(),
          db.product.count({ where: { featured: true } }),
          db.galleryItem.count({ where: { featured: true } }),
        ]);

      return {
        productCount,
        galleryCount,
        featuredProductCount,
        featuredGalleryCount,
      };
    },
  );
}
