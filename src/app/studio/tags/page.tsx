import { saveTagAction } from "@/app/studio/actions";
import { AdminShell } from "@/components/admin/admin-shell";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/field";
import { requireAdmin } from "@/lib/admin/auth";
import { getAdminTags } from "@/lib/admin/data";

export default async function TagsPage() {
  await requireAdmin();
  const tags = await getAdminTags();

  return (
    <AdminShell>
      <h1 className="text-3xl font-semibold text-white">Tags</h1>
      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_22rem]">
        <div className="overflow-hidden rounded-lg border border-line bg-panel">
          {tags.map((tag) => (
            <div key={tag.id} className="border-b border-line p-4">
              <p className="font-medium text-white">#{tag.slug}</p>
              <p className="mt-1 text-sm text-slate-400">
                {tag.tag_translations?.map((item: { locale: string; name: string }) => `${item.locale}: ${item.name}`).join(" / ") || "Seed placeholder"}
              </p>
            </div>
          ))}
          {!tags.length ? <p className="p-6 text-sm text-slate-400">No tags yet.</p> : null}
        </div>
        <form action={saveTagAction} className="rounded-lg border border-line bg-panel p-5">
          <h2 className="text-lg font-semibold text-white">Add tag</h2>
          <div className="mt-5 grid gap-4">
            <Field label="Slug">
              <Input name="slug" required placeholder="opsec" />
            </Field>
            <Field label="Vietnamese name">
              <Input name="vi_name" required />
            </Field>
            <Field label="English name">
              <Input name="en_name" required />
            </Field>
            <Button>Add tag</Button>
          </div>
        </form>
      </div>
    </AdminShell>
  );
}
