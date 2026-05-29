import Link from "next/link";
import { AdminShell } from "@/components/admin/admin-shell";
import { ButtonLink } from "@/components/ui/button";
import { requireAdmin } from "@/lib/admin/auth";
import { getAdminPosts } from "@/lib/admin/data";
import { formatDate } from "@/lib/utils";

export default async function PostsPage() {
  await requireAdmin();
  const posts = await getAdminPosts();

  return (
    <AdminShell>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-white">Posts</h1>
          <p className="mt-2 text-slate-400">Draft, publish, and edit multilingual articles.</p>
        </div>
        <ButtonLink href="/studio/posts/new">New post</ButtonLink>
      </div>
      <div className="mt-8 overflow-hidden rounded-lg border border-line bg-panel">
        {posts.map((post) => (
          <Link key={post.id} href={`/studio/posts/${post.id}`} className="focus-ring grid gap-2 border-b border-line p-4 hover:bg-white/5 md:grid-cols-[1fr_8rem_10rem] md:items-center">
            <span className="font-medium text-white">{post.post_translations.find((item) => item.locale === "en")?.title ?? post.slug}</span>
            <span className="text-sm text-slate-300">{post.status}</span>
            <span className="text-sm text-slate-400">{formatDate(post.updated_at, "en")}</span>
          </Link>
        ))}
        {!posts.length ? <p className="p-6 text-sm text-slate-400">No posts yet.</p> : null}
      </div>
    </AdminShell>
  );
}
