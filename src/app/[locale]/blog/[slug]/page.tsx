import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleBody } from "@/components/public/article-body";
import { getPostBySlug } from "@/lib/content";
import { formatDate, readingMinutes } from "@/lib/utils";
import { isLocale, type Locale } from "@/lib/i18n";

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const post = await getPostBySlug(locale, slug);
  if (!post) return {};
  const title = post.seo_title || post.title;
  const description = post.seo_description || post.excerpt || undefined;
  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/blog/${slug}`,
      languages: { vi: `/vi/blog/${slug}`, en: `/en/blog/${slug}` }
    },
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime: post.published_at ?? undefined,
      images: post.cover_image_url ? [post.cover_image_url] : undefined
    }
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  const post = await getPostBySlug(locale, slug);
  if (!post) notFound();

  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <article>
        <div className="flex flex-wrap items-center gap-2 text-sm text-slate-400">
          {post.category ? <span className="text-bitcoin">{post.category.name}</span> : null}
          <span>{formatDate(post.published_at, locale)}</span>
          <span>{readingMinutes(post.content)} min read</span>
        </div>
        <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight text-white">{post.title}</h1>
        {post.excerpt ? <p className="mt-5 text-lg leading-8 text-slate-300">{post.excerpt}</p> : null}
        <div className="mt-8 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span key={tag.id} className="rounded-full border border-line px-3 py-1 text-sm text-slate-300">
              #{tag.name}
            </span>
          ))}
        </div>
        <div className="mt-10">
          <ArticleBody content={post.content} />
        </div>
      </article>
    </main>
  );
}
