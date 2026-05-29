import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/ui/button";
import { PostCard } from "@/components/public/post-card";
import { getCategories, getPublishedPosts } from "@/lib/content";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const title = locale === "vi" ? "killerwhaleslabs - crypto tips và web3 guides" : "killerwhaleslabs - crypto tips and web3 guides";
  return {
    title,
    alternates: {
      canonical: `/${locale}`,
      languages: { vi: "/vi", en: "/en" }
    }
  };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  const t = getDictionary(locale);
  const [posts, categories] = await Promise.all([getPublishedPosts(locale), getCategories(locale)]);

  return (
    <main>
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-[1.1fr_0.9fr] md:py-24 lg:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-bitcoin">{t.hero.eyebrow}</p>
          <h1 className="mt-5 text-5xl font-semibold tracking-tight text-white sm:text-6xl">killerwhaleslabs</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">{t.hero.subtitle}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={`/${locale}/blog`}>{t.hero.primary}</ButtonLink>
            <ButtonLink href={`/${locale}/category/${categories[0]?.slug ?? "security"}`} variant="secondary">
              {t.hero.secondary}
            </ButtonLink>
          </div>
        </div>
        <div className="rounded-lg border border-line bg-panel/80 p-5 shadow-soft">
          <div className="grid grid-cols-2 gap-3">
            {["BTC", "OPSEC", "WEB3", "AIRDROP"].map((label) => (
              <div key={label} className="rounded-md border border-line bg-slate-950/60 p-4">
                <p className="text-xs text-slate-500">desk</p>
                <p className="mt-6 text-2xl font-semibold text-white">{label}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-md border border-line bg-gradient-to-r from-orange-500/10 to-cyan-400/10 p-4">
            <p className="text-sm leading-6 text-slate-300">
              Practical content for reducing noise: wallet safety, technical workflows, project review notes, and research-ready structure.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl font-semibold text-white">{t.sections.latest}</h2>
          <Link className="focus-ring rounded-md px-3 py-2 text-sm text-cyan hover:bg-white/5" href={`/${locale}/blog`}>
            {t.nav.blog}
          </Link>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {posts.slice(0, 4).map((post) => (
            <PostCard key={post.id} post={post} locale={locale} />
          ))}
        </div>
      </section>
    </main>
  );
}
