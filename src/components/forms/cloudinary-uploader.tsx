"use client";

import { useId, useState } from "react";
import { Film, ImageIcon, LoaderCircle, UploadCloud, X } from "lucide-react";

export type MediaAssetValue = {
  publicId: string;
  secureUrl: string;
  resourceType: "IMAGE" | "VIDEO";
  format?: string | null;
  width?: number | null;
  height?: number | null;
  duration?: number | null;
};

type CloudinaryUploaderProps = {
  label: string;
  description?: string;
  accept?: string;
  value: MediaAssetValue | null;
  onChange: (value: MediaAssetValue | null) => void;
};

export function CloudinaryUploader({
  label,
  description,
  accept = "image/*,video/*",
  value,
  onChange,
}: CloudinaryUploaderProps) {
  const inputId = useId();
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFileChange(file: File) {
    setIsUploading(true);
    setError(null);

    try {
      const uploadType = file.type.startsWith("video/") ? "video" : "image";
      const signatureResponse = await fetch("/api/cloudinary/signature", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          resourceType: uploadType,
        }),
      });

      const signaturePayload = await signatureResponse.json();

      if (!signatureResponse.ok) {
        throw new Error(signaturePayload.error || "Unable to prepare upload.");
      }

      const formData = new FormData();
      formData.append("file", file);
      formData.append("api_key", signaturePayload.apiKey);
      formData.append("timestamp", String(signaturePayload.timestamp));
      formData.append("folder", signaturePayload.folder);
      formData.append("signature", signaturePayload.signature);

      const uploadResponse = await fetch(
        `https://api.cloudinary.com/v1_1/${signaturePayload.cloudName}/${uploadType}/upload`,
        {
          method: "POST",
          body: formData,
        },
      );

      const uploadPayload = await uploadResponse.json();

      if (!uploadResponse.ok) {
        throw new Error(
          uploadPayload.error?.message || "Cloudinary upload failed.",
        );
      }

      onChange({
        publicId: uploadPayload.public_id,
        secureUrl: uploadPayload.secure_url,
        resourceType: uploadType === "video" ? "VIDEO" : "IMAGE",
        format: uploadPayload.format,
        width: uploadPayload.width,
        height: uploadPayload.height,
        duration: uploadPayload.duration,
      });
    } catch (uploadError) {
      setError(
        uploadError instanceof Error
          ? uploadError.message
          : "Something went wrong during upload.",
      );
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <div className="space-y-3">
      <div className="space-y-1">
        <label className="field-label" htmlFor={inputId}>
          {label}
        </label>
        {description ? (
          <p className="text-sm text-white/55">{description}</p>
        ) : null}
      </div>

      <label
        className="flex cursor-pointer flex-col items-center justify-center rounded-3xl border border-dashed border-white/15 bg-black/20 px-5 py-8 text-center transition hover:border-amber-300/60 hover:bg-black/30"
        htmlFor={inputId}
      >
        <div className="mb-3 rounded-full border border-white/10 bg-white/5 p-3">
          {isUploading ? (
            <LoaderCircle className="h-5 w-5 animate-spin text-amber-300" />
          ) : (
            <UploadCloud className="h-5 w-5 text-amber-300" />
          )}
        </div>
        <span className="text-sm font-medium text-white">
          {isUploading ? "Uploading to Cloudinary..." : "Select image or video"}
        </span>
        <span className="mt-2 text-xs text-white/50">
          Cloudinary delivers uploads with auto-format and auto-quality on the public site.
        </span>
      </label>

      <input
        accept={accept}
        className="sr-only"
        id={inputId}
        onChange={(event) => {
          const file = event.target.files?.[0];

          if (file) {
            void handleFileChange(file);
          }

          event.target.value = "";
        }}
        type="file"
      />

      {value ? (
        <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
          <div className="mb-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm text-white/70">
              {value.resourceType === "VIDEO" ? (
                <Film className="h-4 w-4 text-amber-300" />
              ) : (
                <ImageIcon className="h-4 w-4 text-amber-300" />
              )}
              <span>
                {value.resourceType === "VIDEO" ? "Video ready" : "Image ready"}
              </span>
            </div>
            <button
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 text-xs text-white/70 transition hover:border-white/25 hover:text-white"
              onClick={() => onChange(null)}
              type="button"
            >
              <X className="h-3.5 w-3.5" />
              Remove
            </button>
          </div>

          {value.resourceType === "VIDEO" ? (
            <video
              className="h-52 w-full rounded-2xl border border-white/10 bg-black object-cover"
              controls
              preload="metadata"
              src={value.secureUrl}
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              alt="Uploaded preview"
              className="h-52 w-full rounded-2xl border border-white/10 object-cover"
              src={value.secureUrl}
            />
          )}
        </div>
      ) : null}

      {error ? <p className="text-sm text-rose-300">{error}</p> : null}
    </div>
  );
}
