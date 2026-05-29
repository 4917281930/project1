import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import type { Category, Tag } from "@/lib/types";
import { cn } from "@/lib/utils";

export function FilterBar({
  locale,
  categories,
  tags,
  active
}: {
  locale: Locale;
  categories: Category[];
  tags: Tag[];
  active?: string;
}) {
  return (
    <aside className="space-y-6 rounded-lg border border-line bg-panel p-4">
      <div>
        <h2 className="text-sm font-semibold text-white">Categories</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {categories.map((category) => (
            <Link
              key={category.id}
              className={cn(
                "focus-ring rounded-full border px-3 py-1.5 text-sm transition",
                active === category.slug ? "border-bitcoin bg-bitcoin/10 text-orange-100" : "border-line text-slate-300 hover:text-white"
              )}
              href={`/${locale}/category/${category.slug}`}
            >
              {category.name}
            </Link>
          ))}
        </div>
      </div>
      <div>
        <h2 className="text-sm font-semibold text-white">Tags</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Link
              key={tag.id}
              className={cn(
                "focus-ring rounded-full border px-3 py-1.5 text-sm transition",
                active === tag.slug ? "border-cyan bg-cyan/10 text-cyan" : "border-line text-slate-300 hover:text-white"
              )}
              href={`/${locale}/tag/${tag.slug}`}
            >
              #{tag.name}
            </Link>
          ))}
        </div>
      </div>
    </aside>
  );
}
