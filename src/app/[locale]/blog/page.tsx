import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FilterBar } from "@/components/public/filter-bar";
import { PostCard } from "@/components/public/post-card";
import { getCategories, getPublishedPosts, getTags } from "@/lib/content";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: locale === "vi" ? "Bài viết" : "Articles", alternates: { canonical: `/${locale}/blog` } };
}

export default async function BlogPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  const t = getDictionary(locale);
  const [posts, categories, tags] = await Promise.all([getPublishedPosts(locale), getCategories(locale), getTags(locale)]);

  return (
    <main className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_18rem] lg:px-8">
      <section>
        <h1 className="text-3xl font-semibold text-white">{t.nav.blog}</h1>
        <div className="mt-6 grid gap-4">
          {posts.length ? posts.map((post) => <PostCard key={post.id} post={post} locale={locale} />) : <p className="text-slate-400">{t.sections.empty}</p>}
        </div>
      </section>
      <FilterBar locale={locale} categories={categories} tags={tags} />
    </main>
  );
}
