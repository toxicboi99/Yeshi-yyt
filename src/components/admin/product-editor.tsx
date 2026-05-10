"use client";

import { useState } from "react";
import type { Product } from "@prisma/client";
import { deleteProductAction, upsertProductAction } from "@/actions/admin";
import {
  CloudinaryUploader,
  type MediaAssetValue,
} from "@/components/forms/cloudinary-uploader";
import { SubmitButton } from "@/components/forms/submit-button";

type ProductEditorProps = {
  product?: Product;
};

function toAsset(product?: Product): MediaAssetValue | null {
  if (!product) {
    return null;
  }

  return {
    publicId: product.mediaPublicId,
    secureUrl: product.mediaSecureUrl,
    resourceType: product.mediaResourceType,
    format: product.mediaFormat,
    width: product.mediaWidth,
    height: product.mediaHeight,
    duration: product.videoDuration,
  };
}

export function ProductEditor({ product }: ProductEditorProps) {
  const [asset, setAsset] = useState<MediaAssetValue | null>(toAsset(product));

  return (
    <article className="panel p-6">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <div className="eyebrow">{product ? "Edit product" : "Create product"}</div>
          <h3 className="mt-2 text-2xl font-semibold text-white">
            {product ? product.name : "New product entry"}
          </h3>
        </div>
      </div>

      <form action={upsertProductAction} className="space-y-5">
        {product ? <input name="id" type="hidden" value={product.id} /> : null}

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="field-label" htmlFor={`name-${product?.id || "new"}`}>
              Product name
            </label>
            <input
              className="field-input"
              defaultValue={product?.name}
              id={`name-${product?.id || "new"}`}
              name="name"
              required
            />
          </div>

          <div>
            <label className="field-label" htmlFor={`category-${product?.id || "new"}`}>
              Category
            </label>
            <input
              className="field-input"
              defaultValue={product?.category}
              id={`category-${product?.id || "new"}`}
              name="category"
              placeholder="Fresh produce, export line, logistics service"
              required
            />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="field-label" htmlFor={`slug-${product?.id || "new"}`}>
              Slug
            </label>
            <input
              className="field-input"
              defaultValue={product?.slug}
              id={`slug-${product?.id || "new"}`}
              name="slug"
              placeholder="Leave blank to generate from the name"
            />
          </div>

          <div>
            <label className="field-label" htmlFor={`price-${product?.id || "new"}`}>
              Price label
            </label>
            <input
              className="field-input"
              defaultValue={product?.priceLabel || ""}
              id={`price-${product?.id || "new"}`}
              name="priceLabel"
              placeholder="On request, Seasonal, MOQ available"
            />
          </div>
        </div>

        <div>
          <label className="field-label" htmlFor={`summary-${product?.id || "new"}`}>
            Short summary
          </label>
          <textarea
            className="field-textarea"
            defaultValue={product?.summary}
            id={`summary-${product?.id || "new"}`}
            name="summary"
            required
            rows={3}
          />
        </div>

        <div>
          <label className="field-label" htmlFor={`description-${product?.id || "new"}`}>
            Full description
          </label>
          <textarea
            className="field-textarea"
            defaultValue={product?.description}
            id={`description-${product?.id || "new"}`}
            name="description"
            required
            rows={6}
          />
        </div>

        <div className="grid gap-4 md:grid-cols-[160px_1fr]">
          <div>
            <label className="field-label" htmlFor={`sort-${product?.id || "new"}`}>
              Sort order
            </label>
            <input
              className="field-input"
              defaultValue={product?.sortOrder ?? 0}
              id={`sort-${product?.id || "new"}`}
              min={0}
              name="sortOrder"
              type="number"
            />
          </div>

          <div className="flex items-end">
            <label className="inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white/75">
              <input
                className="h-4 w-4 rounded border-white/15 bg-black/20"
                defaultChecked={product?.featured}
                name="featured"
                type="checkbox"
              />
              Feature this product
            </label>
          </div>
        </div>

        <CloudinaryUploader
          description="Upload the product image or promo video that should appear on the site."
          label="Product media"
          value={asset}
          onChange={setAsset}
        />

        <div>
          <label className="field-label" htmlFor={`alt-${product?.id || "new"}`}>
            Alt text
          </label>
          <input
            className="field-input"
            defaultValue={product?.mediaAlt || ""}
            id={`alt-${product?.id || "new"}`}
            name="mediaAlt"
            placeholder="Describe the uploaded media for accessibility"
          />
        </div>

        <input name="mediaPublicId" type="hidden" value={asset?.publicId || ""} />
        <input name="mediaSecureUrl" type="hidden" value={asset?.secureUrl || ""} />
        <input
          name="mediaResourceType"
          type="hidden"
          value={asset?.resourceType || "IMAGE"}
        />
        <input name="mediaFormat" type="hidden" value={asset?.format || ""} />
        <input name="mediaWidth" type="hidden" value={asset?.width || ""} />
        <input name="mediaHeight" type="hidden" value={asset?.height || ""} />
        <input
          name="videoDuration"
          type="hidden"
          value={asset?.duration || ""}
        />

        <div className="flex flex-wrap gap-3">
          <SubmitButton pendingLabel="Saving product...">
            {product ? "Update product" : "Create product"}
          </SubmitButton>

          {product ? (
            <button
              className="inline-flex items-center justify-center rounded-full border border-rose-400/25 px-5 py-3 text-sm font-medium text-rose-200 transition hover:border-rose-300 hover:text-white"
              formAction={deleteProductAction}
              type="submit"
            >
              Delete product
            </button>
          ) : null}
        </div>
      </form>
    </article>
  );
}
