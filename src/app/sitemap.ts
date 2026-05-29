import type { MetadataRoute } from "next";
import { getPublishedPosts } from "@/lib/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const entries: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/vi`, alternates: { languages: { vi: `${siteUrl}/vi`, en: `${siteUrl}/en` } } },
    { url: `${siteUrl}/en`, alternates: { languages: { vi: `${siteUrl}/vi`, en: `${siteUrl}/en` } } },
    { url: `${siteUrl}/vi/blog` },
    { url: `${siteUrl}/en/blog` }
  ];

  const [viPosts, enPosts] = await Promise.all([getPublishedPosts("vi"), getPublishedPosts("en")]);
  for (const post of viPosts) entries.push({ url: `${siteUrl}/vi/blog/${post.slug}`, lastModified: post.updated_at });
  for (const post of enPosts) entries.push({ url: `${siteUrl}/en/blog/${post.slug}`, lastModified: post.updated_at });

  return entries;
}
