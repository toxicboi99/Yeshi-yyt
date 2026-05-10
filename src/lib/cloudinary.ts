import type { MediaType } from "@prisma/client";
import { v2 as cloudinary } from "cloudinary";

let cloudinaryConfigured = false;

function getCloudinaryClient() {
  if (!process.env.CLOUDINARY_CLOUD_NAME) {
    throw new Error("CLOUDINARY_CLOUD_NAME is not configured.");
  }

  if (!process.env.CLOUDINARY_API_KEY) {
    throw new Error("CLOUDINARY_API_KEY is not configured.");
  }

  if (!process.env.CLOUDINARY_API_SECRET) {
    throw new Error("CLOUDINARY_API_SECRET is not configured.");
  }

  if (!cloudinaryConfigured) {
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
      secure: true,
    });

    cloudinaryConfigured = true;
  }

  return cloudinary;
}

export function isCloudinaryConfigured() {
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_SECRET,
  );
}

export function getCloudinaryCloudName() {
  return process.env.CLOUDINARY_CLOUD_NAME ?? "";
}

export function getCloudinaryApiKey() {
  if (!process.env.CLOUDINARY_API_KEY) {
    throw new Error("CLOUDINARY_API_KEY is not configured.");
  }

  return process.env.CLOUDINARY_API_KEY;
}

export function getCloudinaryFolder() {
  return process.env.CLOUDINARY_FOLDER?.trim() || "yyt";
}

export function signUploadParams(params: Record<string, string | number>) {
  const client = getCloudinaryClient();

  return client.utils.api_sign_request(
    params,
    process.env.CLOUDINARY_API_SECRET as string,
  );
}

export async function deleteCloudinaryAsset(
  publicId: string,
  resourceType: MediaType,
) {
  if (!publicId || !isCloudinaryConfigured()) {
    return;
  }

  const client = getCloudinaryClient();

  await client.uploader.destroy(publicId, {
    resource_type: resourceType === "VIDEO" ? "video" : "image",
  });
}

type DeliveryOptions = {
  publicId: string;
  secureUrl?: string | null;
  resourceType: MediaType;
  width?: number;
  height?: number;
  crop?: "fill" | "limit" | "fit";
};

export function buildCloudinaryUrl({
  publicId,
  secureUrl,
  resourceType,
  width,
  height,
  crop = "limit",
}: DeliveryOptions) {
  const cloudName = getCloudinaryCloudName();

  if (!cloudName) {
    return secureUrl ?? "";
  }

  const transforms = ["f_auto", "q_auto", "dpr_auto"];

  if (width) {
    transforms.push(`w_${width}`);
  }

  if (height) {
    transforms.push(`h_${height}`);
  }

  if (width || height) {
    transforms.push(`c_${crop}`);
  }

  const assetType = resourceType === "VIDEO" ? "video" : "image";

  return `https://res.cloudinary.com/${cloudName}/${assetType}/upload/${transforms.join(",")}/${publicId}`;
}

export function buildVideoPosterUrl({
  publicId,
  secureUrl,
  width,
}: {
  publicId: string;
  secureUrl?: string | null;
  width?: number;
}) {
  const cloudName = getCloudinaryCloudName();

  if (!cloudName) {
    return secureUrl ?? "";
  }

  const transforms = ["so_0", "f_jpg", "q_auto", "dpr_auto"];

  if (width) {
    transforms.push(`w_${width}`, "c_limit");
  }

  return `https://res.cloudinary.com/${cloudName}/video/upload/${transforms.join(",")}/${publicId}.jpg`;
}
