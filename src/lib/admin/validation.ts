import { z } from "zod";

export const postFormSchema = z.object({
  id: z.string().uuid().optional(),
  slug: z.string().min(3).max(120).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use a URL-safe slug."),
  status: z.enum(["draft", "published"]),
  cover_image_url: z.string().url().optional().or(z.literal("")),
  category_id: z.string().uuid().optional().or(z.literal("")),
  tags: z.array(z.string().uuid()).default([]),
  vi_title: z.string().min(3),
  vi_excerpt: z.string().max(300).optional(),
  vi_content: z.string().min(10),
  vi_seo_title: z.string().max(70).optional(),
  vi_seo_description: z.string().max(170).optional(),
  en_title: z.string().min(3),
  en_excerpt: z.string().max(300).optional(),
  en_content: z.string().min(10),
  en_seo_title: z.string().max(70).optional(),
  en_seo_description: z.string().max(170).optional()
});

export const taxonomySchema = z.object({
  slug: z.string().min(2).max(80).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  vi_name: z.string().min(2),
  en_name: z.string().min(2),
  vi_description: z.string().max(240).optional(),
  en_description: z.string().max(240).optional()
});
