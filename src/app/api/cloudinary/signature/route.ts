import { NextResponse } from "next/server";
import { z } from "zod";
import {
  getCloudinaryApiKey,
  getCloudinaryCloudName,
  getCloudinaryFolder,
  isCloudinaryConfigured,
  signUploadParams,
} from "@/lib/cloudinary";

export const runtime = "nodejs";

const signatureRequestSchema = z.object({
  resourceType: z.enum(["image", "video"]).default("image"),
});

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const parsed = signatureRequestSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Invalid upload request.",
      },
      { status: 400 },
    );
  }

  if (!isCloudinaryConfigured()) {
    return NextResponse.json(
      {
        error: "Cloudinary is not configured yet. Add the Cloudinary keys in .env.",
      },
      { status: 500 },
    );
  }

  const timestamp = Math.floor(Date.now() / 1000);
  const folder = getCloudinaryFolder();
  const signature = signUploadParams({
    folder,
    timestamp,
  });

  return NextResponse.json({
    apiKey: getCloudinaryApiKey(),
    cloudName: getCloudinaryCloudName(),
    folder,
    signature,
    timestamp,
  });
}
