import { notFound } from "next/navigation";
import { AdminShell } from "@/components/admin/admin-shell";
import { DeletePostForm, PostForm } from "@/components/admin/post-form";
import { requireAdmin } from "@/lib/admin/auth";
import { getAdminCategories, getAdminPost, getAdminTags } from "@/lib/admin/data";

export default async function EditPostPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const [post, categories, tags] = await Promise.all([getAdminPost(id), getAdminCategories(), getAdminTags()]);
  if (!post) notFound();

  return (
    <AdminShell>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-white">Edit post</h1>
          <p className="mt-2 text-slate-400">{post.slug}</p>
        </div>
        <DeletePostForm id={post.id} />
      </div>
      <div className="mt-8">
        <PostForm post={post} categories={categories} tags={tags} />
      </div>
    </AdminShell>
  );
}
