import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import type { PostCard as PostCardType } from "@/lib/types";
import { formatDate, readingMinutes } from "@/lib/utils";

export function PostCard({ post, locale }: { post: PostCardType; locale: Locale }) {
  return (
    <article className="group rounded-lg border border-line bg-panel p-5 transition hover:border-slate-500/40 hover:bg-panel2">
      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
        {post.category ? (
          <Link className="focus-ring rounded-sm text-bitcoin hover:text-orange-200" href={`/${locale}/category/${post.category.slug}`}>
            {post.category.name}
          </Link>
        ) : null}
        <span>{formatDate(post.published_at, locale)}</span>
        <span>{readingMinutes(post.content ?? post.excerpt ?? "")} min</span>
      </div>
      <h2 className="mt-4 text-xl font-semibold leading-snug text-white">
        <Link className="focus-ring rounded-sm group-hover:text-cyan" href={`/${locale}/blog/${post.slug}`}>
          {post.title}
        </Link>
      </h2>
      {post.excerpt ? <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-400">{post.excerpt}</p> : null}
      {post.tags.length ? (
        <div className="mt-5 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <Link
              key={tag.id}
              className="focus-ring rounded-full border border-line px-2.5 py-1 text-xs text-slate-300 hover:border-cyan/60 hover:text-white"
              href={`/${locale}/tag/${tag.slug}`}
            >
              #{tag.name}
            </Link>
          ))}
        </div>
      ) : null}
    </article>
  );
}
