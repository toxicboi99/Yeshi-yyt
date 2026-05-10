import { z } from "zod";

function emptyToUndefined(value: unknown) {
  if (typeof value !== "string") {
    return value;
  }

  const trimmed = value.trim();

  return trimmed ? trimmed : undefined;
}

const optionalStringField = z.preprocess(
  emptyToUndefined,
  z.string().trim().optional(),
);

const checkboxField = z.preprocess(
  (value) => value === "on" || value === "true" || value === true,
  z.boolean(),
);

const integerField = z.preprocess(
  (value) => (value === undefined || value === null || value === "" ? 0 : Number(value)),
  z.number().int().min(0),
);

const optionalIntegerField = z.preprocess(
  (value) =>
    value === undefined || value === null || value === ""
      ? undefined
      : Number(value),
  z.number().int().positive().optional(),
);

const optionalNumberField = z.preprocess(
  (value) =>
    value === undefined || value === null || value === ""
      ? undefined
      : Number(value),
  z.number().nonnegative().optional(),
);

export const productFormSchema = z.object({
  id: optionalStringField,
  name: z.string().trim().min(2).max(120),
  slug: optionalStringField,
  category: z.string().trim().min(2).max(80),
  summary: z.string().trim().min(12).max(240),
  description: z.string().trim().min(20).max(3000),
  priceLabel: optionalStringField,
  featured: checkboxField,
  sortOrder: integerField,
  mediaPublicId: z.string().trim().min(1),
  mediaSecureUrl: z.string().trim().url(),
  mediaResourceType: z.enum(["IMAGE", "VIDEO"]),
  mediaFormat: optionalStringField,
  mediaAlt: optionalStringField,
  mediaWidth: optionalIntegerField,
  mediaHeight: optionalIntegerField,
  videoDuration: optionalNumberField,
});

export type ProductFormValues = z.infer<typeof productFormSchema>;

export const galleryFormSchema = z.object({
  id: optionalStringField,
  title: z.string().trim().min(2).max(120),
  description: optionalStringField,
  featured: checkboxField,
  sortOrder: integerField,
  mediaPublicId: z.string().trim().min(1),
  mediaSecureUrl: z.string().trim().url(),
  mediaResourceType: z.enum(["IMAGE", "VIDEO"]),
  mediaFormat: optionalStringField,
  mediaAlt: optionalStringField,
  mediaWidth: optionalIntegerField,
  mediaHeight: optionalIntegerField,
  videoDuration: optionalNumberField,
});

export type GalleryFormValues = z.infer<typeof galleryFormSchema>;

export const contactFormSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email(),
  phone: optionalStringField,
  company: optionalStringField,
  service: z.string().trim().min(2).max(80),
  message: z.string().trim().min(10).max(1200),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
