import { notFound } from "next/navigation";
import { FilterBar } from "@/components/public/filter-bar";
import { PostCard } from "@/components/public/post-card";
import { getCategories, getPublishedPosts, getTags } from "@/lib/content";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";

export default async function CategoryPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  const t = getDictionary(locale);
  const [posts, categories, tags] = await Promise.all([
    getPublishedPosts(locale, { category: slug }),
    getCategories(locale),
    getTags(locale)
  ]);
  const category = categories.find((item) => item.slug === slug);

  return (
    <main className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_18rem] lg:px-8">
      <section>
        <p className="text-sm uppercase tracking-[0.2em] text-bitcoin">Category</p>
        <h1 className="mt-3 text-3xl font-semibold text-white">{category?.name ?? slug}</h1>
        {category?.description ? <p className="mt-3 text-slate-400">{category.description}</p> : null}
        <div className="mt-6 grid gap-4">
          {posts.length ? posts.map((post) => <PostCard key={post.id} post={post} locale={locale} />) : <p className="text-slate-400">{t.sections.empty}</p>}
        </div>
      </section>
      <FilterBar locale={locale} categories={categories} tags={tags} active={slug} />
    </main>
  );
}
