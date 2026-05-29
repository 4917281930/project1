import { AdminShell } from "@/components/admin/admin-shell";
import { PostForm } from "@/components/admin/post-form";
import { requireAdmin } from "@/lib/admin/auth";
import { getAdminCategories, getAdminTags } from "@/lib/admin/data";

export default async function NewPostPage() {
  await requireAdmin();
  const [categories, tags] = await Promise.all([getAdminCategories(), getAdminTags()]);

  return (
    <AdminShell>
      <h1 className="text-3xl font-semibold text-white">New post</h1>
      <div className="mt-8">
        <PostForm categories={categories} tags={tags} />
      </div>
    </AdminShell>
  );
}
