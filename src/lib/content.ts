import { unstable_noStore as noStore } from "next/cache";
import { hasSupabaseEnv } from "./supabase/env";
import { createSupabaseServerClient } from "./supabase/server";
import { demoCategories, demoTags, getDemoPosts } from "./demo-content";
import type { Locale } from "./i18n";
import type { Category, PostCard, PostDetail, Tag } from "./types";

type PostRow = {
  id: string;
  slug: string;
  status: "draft" | "published";
  cover_image_url: string | null;
  published_at: string | null;
  created_at: string;
  updated_at: string;
  category_id: string | null;
  post_translations: {
    title: string;
    excerpt: string | null;
    content: string;
    seo_title: string | null;
    seo_description: string | null;
  }[];
  categories: {
    id: string;
    slug: string;
    category_translations: { name: string; description: string | null }[];
  } | null;
  post_tags: {
    tags: {
      id: string;
      slug: string;
      tag_translations: { name: string }[];
    } | null;
  }[];
};

function mapPost(row: PostRow): PostDetail | null {
  const translation = row.post_translations[0];
  if (!translation) return null;

  return {
    id: row.id,
    slug: row.slug,
    status: row.status,
    cover_image_url: row.cover_image_url,
    published_at: row.published_at,
    created_at: row.created_at,
    updated_at: row.updated_at,
    title: translation.title,
    excerpt: translation.excerpt,
    content: translation.content,
    seo_title: translation.seo_title,
    seo_description: translation.seo_description,
    category: row.categories?.category_translations[0]
      ? {
          id: row.categories.id,
          slug: row.categories.slug,
          name: row.categories.category_translations[0].name,
          description: row.categories.category_translations[0].description
        }
      : null,
    tags: row.post_tags.flatMap((item) => {
      const tag = item.tags;
      const label = tag?.tag_translations[0];
      return tag && label ? [{ id: tag.id, slug: tag.slug, name: label.name }] : [];
    })
  };
}

const postSelect = `
  id,
  slug,
  status,
  cover_image_url,
  published_at,
  created_at,
  updated_at,
  category_id,
  post_translations!inner(title, excerpt, content, seo_title, seo_description),
  categories(id, slug, category_translations(name, description)),
  post_tags(tags(id, slug, tag_translations(name)))
`;

export async function getPublishedPosts(locale: Locale, filters?: { category?: string; tag?: string }): Promise<PostCard[]> {
  noStore();

  if (!hasSupabaseEnv()) {
    let posts = getDemoPosts(locale);
    if (filters?.category) posts = posts.filter((post) => post.category?.slug === filters.category);
    if (filters?.tag) posts = posts.filter((post) => post.tags.some((tag) => tag.slug === filters.tag));
    return posts;
  }

  const supabase = await createSupabaseServerClient();
  let query = supabase
    .from("posts")
    .select(postSelect)
    .eq("status", "published")
    .eq("post_translations.locale", locale)
    .eq("categories.category_translations.locale", locale)
    .eq("post_tags.tags.tag_translations.locale", locale)
    .order("published_at", { ascending: false });

  if (filters?.category) query = query.eq("categories.slug", filters.category);
  if (filters?.tag) query = query.eq("post_tags.tags.slug", filters.tag);

  const { data, error } = await query;
  if (error) throw new Error(error.message);

  return ((data ?? []) as unknown as PostRow[]).map(mapPost).filter(Boolean) as PostCard[];
}

export async function getPostBySlug(locale: Locale, slug: string): Promise<PostDetail | null> {
  noStore();

  if (!hasSupabaseEnv()) {
    return getDemoPosts(locale).find((post) => post.slug === slug) ?? null;
  }

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("posts")
    .select(postSelect)
    .eq("status", "published")
    .eq("slug", slug)
    .eq("post_translations.locale", locale)
    .eq("categories.category_translations.locale", locale)
    .eq("post_tags.tags.tag_translations.locale", locale)
    .maybeSingle();

  if (error) throw new Error(error.message);
  return data ? mapPost(data as unknown as PostRow) : null;
}

export async function getCategories(locale: Locale): Promise<Category[]> {
  noStore();

  if (!hasSupabaseEnv()) return demoCategories;

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("categories")
    .select("id, slug, category_translations!inner(name, description)")
    .eq("category_translations.locale", locale)
    .order("slug");

  if (error) throw new Error(error.message);
  return (data ?? []).map((category) => ({
    id: category.id,
    slug: category.slug,
    name: category.category_translations[0]?.name ?? category.slug,
    description: category.category_translations[0]?.description ?? null
  }));
}

export async function getTags(locale: Locale): Promise<Tag[]> {
  noStore();

  if (!hasSupabaseEnv()) return demoTags;

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("tags")
    .select("id, slug, tag_translations!inner(name)")
    .eq("tag_translations.locale", locale)
    .order("slug");

  if (error) throw new Error(error.message);
  return (data ?? []).map((tag) => ({
    id: tag.id,
    slug: tag.slug,
    name: tag.tag_translations[0]?.name ?? tag.slug
  }));
}
