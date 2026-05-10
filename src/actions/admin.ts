"use server";

import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdminSession } from "@/lib/auth";
import { deleteCloudinaryAsset } from "@/lib/cloudinary";
import { getDb, hasDatabaseUrl } from "@/lib/prisma";
import { createSlug } from "@/lib/utils";
import { galleryFormSchema, productFormSchema } from "@/lib/validators";

function redirectWithStatus(path: string, status: string): never {
  redirect(`${path}?status=${status}`);
}

function revalidateSharedRoutes() {
  revalidatePath("/");
  revalidatePath("/products");
  revalidatePath("/gallery");
  revalidatePath("/contact");
  revalidatePath("/admin");
  revalidatePath("/admin/products");
  revalidatePath("/admin/gallery");
}

export async function upsertProductAction(formData: FormData) {
  await requireAdminSession();

  if (!hasDatabaseUrl()) {
    redirectWithStatus("/admin/products", "missing-database");
  }

  const parsed = productFormSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!parsed.success) {
    redirectWithStatus("/admin/products", "invalid-product");
  }

  const values = parsed.data;
  const db = getDb();
  const slug = createSlug(values.slug || values.name);
  const payload = {
    name: values.name,
    slug,
    category: values.category,
    summary: values.summary,
    description: values.description,
    priceLabel: values.priceLabel ?? null,
    featured: values.featured,
    sortOrder: values.sortOrder,
    mediaPublicId: values.mediaPublicId,
    mediaSecureUrl: values.mediaSecureUrl,
    mediaResourceType: values.mediaResourceType,
    mediaFormat: values.mediaFormat ?? null,
    mediaAlt: values.mediaAlt ?? null,
    mediaWidth: values.mediaWidth ?? null,
    mediaHeight: values.mediaHeight ?? null,
    videoDuration: values.videoDuration ?? null,
  };

  let previousSlug: string | undefined;

  try {
    if (values.id) {
      const existing = await db.product.findUnique({
        where: { id: values.id },
      });

      if (!existing) {
        redirectWithStatus("/admin/products", "product-not-found");
      }

      previousSlug = existing.slug;

      const updated = await db.product.update({
        where: { id: values.id },
        data: payload,
      });

      if (existing.mediaPublicId !== updated.mediaPublicId) {
        await deleteCloudinaryAsset(
          existing.mediaPublicId,
          existing.mediaResourceType,
        ).catch(() => undefined);
      }
    } else {
      await db.product.create({
        data: payload,
      });
    }
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      redirectWithStatus("/admin/products", "duplicate-product-slug");
    }

    throw error;
  }

  revalidateSharedRoutes();
  revalidatePath(`/products/${slug}`);

  if (previousSlug && previousSlug !== slug) {
    revalidatePath(`/products/${previousSlug}`);
  }

  redirectWithStatus("/admin/products", "product-saved");
}

export async function deleteProductAction(formData: FormData) {
  await requireAdminSession();

  if (!hasDatabaseUrl()) {
    redirectWithStatus("/admin/products", "missing-database");
  }

  const id = String(formData.get("id") ?? "").trim();

  if (!id) {
    redirectWithStatus("/admin/products", "product-not-found");
  }

  const db = getDb();

  const product = await db.product.delete({
    where: { id },
  });

  await deleteCloudinaryAsset(
    product.mediaPublicId,
    product.mediaResourceType,
  ).catch(() => undefined);

  revalidateSharedRoutes();
  revalidatePath(`/products/${product.slug}`);
  redirectWithStatus("/admin/products", "product-deleted");
}

export async function upsertGalleryItemAction(formData: FormData) {
  await requireAdminSession();

  if (!hasDatabaseUrl()) {
    redirectWithStatus("/admin/gallery", "missing-database");
  }

  const parsed = galleryFormSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!parsed.success) {
    redirectWithStatus("/admin/gallery", "invalid-gallery-item");
  }

  const values = parsed.data;
  const db = getDb();
  const payload = {
    title: values.title,
    description: values.description ?? null,
    featured: values.featured,
    sortOrder: values.sortOrder,
    mediaPublicId: values.mediaPublicId,
    mediaSecureUrl: values.mediaSecureUrl,
    mediaResourceType: values.mediaResourceType,
    mediaFormat: values.mediaFormat ?? null,
    mediaAlt: values.mediaAlt ?? null,
    mediaWidth: values.mediaWidth ?? null,
    mediaHeight: values.mediaHeight ?? null,
    videoDuration: values.videoDuration ?? null,
  };

  try {
    if (values.id) {
      const existing = await db.galleryItem.findUnique({
        where: { id: values.id },
      });

      if (!existing) {
        redirectWithStatus("/admin/gallery", "gallery-item-not-found");
      }

      const updated = await db.galleryItem.update({
        where: { id: values.id },
        data: payload,
      });

      if (existing.mediaPublicId !== updated.mediaPublicId) {
        await deleteCloudinaryAsset(
          existing.mediaPublicId,
          existing.mediaResourceType,
        ).catch(() => undefined);
      }
    } else {
      await db.galleryItem.create({
        data: payload,
      });
    }
  } catch (error) {
    throw error;
  }

  revalidateSharedRoutes();
  redirectWithStatus("/admin/gallery", "gallery-item-saved");
}

export async function deleteGalleryItemAction(formData: FormData) {
  await requireAdminSession();

  if (!hasDatabaseUrl()) {
    redirectWithStatus("/admin/gallery", "missing-database");
  }

  const id = String(formData.get("id") ?? "").trim();

  if (!id) {
    redirectWithStatus("/admin/gallery", "gallery-item-not-found");
  }

  const db = getDb();

  const item = await db.galleryItem.delete({
    where: { id },
  });

  await deleteCloudinaryAsset(item.mediaPublicId, item.mediaResourceType).catch(
    () => undefined,
  );

  revalidateSharedRoutes();
  redirectWithStatus("/admin/gallery", "gallery-item-deleted");
}
