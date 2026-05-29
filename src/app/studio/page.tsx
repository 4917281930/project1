import Link from "next/link";
import { AdminShell } from "@/components/admin/admin-shell";
import { ButtonLink } from "@/components/ui/button";
import { requireAdmin } from "@/lib/admin/auth";
import { getAdminCategories, getAdminPosts, getAdminTags } from "@/lib/admin/data";

export default async function StudioPage() {
  await requireAdmin();
  const [posts, categories, tags] = await Promise.all([getAdminPosts(), getAdminCategories(), getAdminTags()]);

  return (
    <AdminShell>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-white">Dashboard</h1>
          <p className="mt-2 text-slate-400">Manage bilingual crypto content and publishing status.</p>
        </div>
        <ButtonLink href="/studio/posts">Manage posts</ButtonLink>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {[
          ["Posts", posts.length],
          ["Categories", categories.length],
          ["Tags", tags.length]
        ].map(([label, value]) => (
          <div key={label} className="rounded-lg border border-line bg-panel p-5">
            <p className="text-sm text-slate-400">{label}</p>
            <p className="mt-4 text-3xl font-semibold text-white">{value}</p>
          </div>
        ))}
      </div>
      <section className="mt-8 rounded-lg border border-line bg-panel p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-white">Recent posts</h2>
          <Link className="focus-ring rounded-md px-3 py-2 text-sm text-cyan hover:bg-white/5" href="/studio/posts">
            View all
          </Link>
        </div>
        <div className="mt-4 divide-y divide-line">
          {posts.slice(0, 5).map((post) => (
            <Link key={post.id} href={`/studio/posts/${post.id}`} className="focus-ring flex items-center justify-between gap-4 py-3">
              <span className="font-medium text-white">{post.post_translations.find((item) => item.locale === "en")?.title ?? post.slug}</span>
              <span className="rounded-full border border-line px-2.5 py-1 text-xs text-slate-300">{post.status}</span>
            </Link>
          ))}
          {!posts.length ? <p className="py-4 text-sm text-slate-400">No posts yet.</p> : null}
        </div>
      </section>
    </AdminShell>
  );
}
