"use client";

import { useState } from "react";
import type { GalleryItem } from "@prisma/client";
import {
  deleteGalleryItemAction,
  upsertGalleryItemAction,
} from "@/actions/admin";
import {
  CloudinaryUploader,
  type MediaAssetValue,
} from "@/components/forms/cloudinary-uploader";
import { SubmitButton } from "@/components/forms/submit-button";

type GalleryEditorProps = {
  item?: GalleryItem;
};

function toAsset(item?: GalleryItem): MediaAssetValue | null {
  if (!item) {
    return null;
  }

  return {
    publicId: item.mediaPublicId,
    secureUrl: item.mediaSecureUrl,
    resourceType: item.mediaResourceType,
    format: item.mediaFormat,
    width: item.mediaWidth,
    height: item.mediaHeight,
    duration: item.videoDuration,
  };
}

export function GalleryEditor({ item }: GalleryEditorProps) {
  const [asset, setAsset] = useState<MediaAssetValue | null>(toAsset(item));

  return (
    <article className="panel p-6">
      <div className="mb-5">
        <div className="eyebrow">{item ? "Edit gallery item" : "Create gallery item"}</div>
        <h3 className="mt-2 text-2xl font-semibold text-white">
          {item ? item.title : "New gallery entry"}
        </h3>
      </div>

      <form action={upsertGalleryItemAction} className="space-y-5">
        {item ? <input name="id" type="hidden" value={item.id} /> : null}

        <div className="grid gap-4 md:grid-cols-[1fr_160px]">
          <div>
            <label className="field-label" htmlFor={`title-${item?.id || "new"}`}>
              Title
            </label>
            <input
              className="field-input"
              defaultValue={item?.title}
              id={`title-${item?.id || "new"}`}
              name="title"
              required
            />
          </div>
          <div>
            <label className="field-label" htmlFor={`sort-${item?.id || "new"}`}>
              Sort order
            </label>
            <input
              className="field-input"
              defaultValue={item?.sortOrder ?? 0}
              id={`sort-${item?.id || "new"}`}
              min={0}
              name="sortOrder"
              type="number"
            />
          </div>
        </div>

        <div>
          <label className="field-label" htmlFor={`description-${item?.id || "new"}`}>
            Description
          </label>
          <textarea
            className="field-textarea"
            defaultValue={item?.description || ""}
            id={`description-${item?.id || "new"}`}
            name="description"
            rows={5}
          />
        </div>

        <CloudinaryUploader
          description="Upload either an image or a video. Gallery entries support both."
          label="Gallery media"
          value={asset}
          onChange={setAsset}
        />

        <div className="grid gap-4 md:grid-cols-[1fr_auto]">
          <div>
            <label className="field-label" htmlFor={`alt-${item?.id || "new"}`}>
              Alt text
            </label>
            <input
              className="field-input"
              defaultValue={item?.mediaAlt || ""}
              id={`alt-${item?.id || "new"}`}
              name="mediaAlt"
              placeholder="Describe the image or video"
            />
          </div>

          <div className="flex items-end">
            <label className="inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white/75">
              <input
                className="h-4 w-4 rounded border-white/15 bg-black/20"
                defaultChecked={item?.featured}
                name="featured"
                type="checkbox"
              />
              Feature this item
            </label>
          </div>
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
          <SubmitButton pendingLabel="Saving gallery item...">
            {item ? "Update gallery item" : "Create gallery item"}
          </SubmitButton>

          {item ? (
            <button
              className="inline-flex items-center justify-center rounded-full border border-rose-400/25 px-5 py-3 text-sm font-medium text-rose-200 transition hover:border-rose-300 hover:text-white"
              formAction={deleteGalleryItemAction}
              type="submit"
            >
              Delete item
            </button>
          ) : null}
        </div>
      </form>
    </article>
  );
}
