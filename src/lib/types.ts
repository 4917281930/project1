import type { Locale } from "./i18n";

export type PostStatus = "draft" | "published";

export type Category = {
  id: string;
  slug: string;
  name: string;
  description: string | null;
};

export type Tag = {
  id: string;
  slug: string;
  name: string;
};

export type PostCard = {
  id: string;
  slug: string;
  status: PostStatus;
  cover_image_url: string | null;
  published_at: string | null;
  created_at: string;
  updated_at: string;
  title: string;
  excerpt: string | null;
  content?: string;
  category: Category | null;
  tags: Tag[];
};

export type PostDetail = PostCard & {
  content: string;
  seo_title: string | null;
  seo_description: string | null;
};

export type PostTranslationInput = {
  locale: Locale;
  title: string;
  excerpt?: string;
  content: string;
  seo_title?: string;
  seo_description?: string;
};
